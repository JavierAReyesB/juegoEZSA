// Example Node.js/Express endpoints for user management
// This is a blueprint for when you connect to a real API with Postgres

import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Middleware (same as content-packs.ts)
const requireAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
};

// GET /api/users/:userId - Get user profile
router.get('/:userId', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;

    // Authorization: users can only access their own data (unless admin)
    if (req.user.id !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        avatar: true,
        bio: true,
        company: true,
        position: true,
        createdAt: true,
        lastLoginAt: true,
        // Don't include sensitive fields like password
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Failed to load user:', error);
    res.status(500).json({ error: 'Failed to load user' });
  }
});

// GET /api/users/:userId/progress - Get user progress
router.get('/:userId/progress', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;

    // Authorization check
    if (req.user.id !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    let progress = await prisma.userProgress.findUnique({
      where: { userId },
      include: {
        masteredQuestions: {
          select: { id: true },
        },
      },
    });

    // Create initial progress if doesn't exist
    if (!progress) {
      progress = await prisma.userProgress.create({
        data: {
          userId,
          xp: 0,
          streakDays: 0,
          dailyLessonCompleted: false,
        },
        include: {
          masteredQuestions: {
            select: { id: true },
          },
        },
      });
    }

    // Convert to frontend format
    const progressData = {
      userId: progress.userId,
      xp: progress.xp,
      streakDays: progress.streakDays,
      masteredQuestions: progress.masteredQuestions.map(q => q.id),
      lastPlayedAt: progress.lastPlayedAt?.toISOString(),
      lastDailyLessonDate: progress.lastDailyLessonDate,
      currentDailyLessonId: progress.currentDailyLessonId,
      dailyLessonCompleted: progress.dailyLessonCompleted,
    };

    res.json({ progress: progressData });
  } catch (error) {
    console.error('Failed to load user progress:', error);
    res.status(500).json({ error: 'Failed to load user progress' });
  }
});

// PUT /api/users/:userId/progress - Update user progress
router.put('/:userId/progress', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    const { progress } = req.body;

    // Authorization check
    if (req.user.id !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Handle mastered questions (convert Set to relation)
    const masteredQuestionIds = Array.isArray(progress.masteredQuestions) 
      ? progress.masteredQuestions 
      : [];

    await prisma.userProgress.upsert({
      where: { userId },
      update: {
        xp: progress.xp,
        streakDays: progress.streakDays,
        lastPlayedAt: progress.lastPlayedAt ? new Date(progress.lastPlayedAt) : null,
        lastDailyLessonDate: progress.lastDailyLessonDate,
        currentDailyLessonId: progress.currentDailyLessonId,
        dailyLessonCompleted: progress.dailyLessonCompleted,
        masteredQuestions: {
          set: masteredQuestionIds.map((id: string) => ({ id })),
        },
      },
      create: {
        userId,
        xp: progress.xp || 0,
        streakDays: progress.streakDays || 0,
        lastPlayedAt: progress.lastPlayedAt ? new Date(progress.lastPlayedAt) : null,
        lastDailyLessonDate: progress.lastDailyLessonDate,
        currentDailyLessonId: progress.currentDailyLessonId,
        dailyLessonCompleted: progress.dailyLessonCompleted || false,
        masteredQuestions: {
          connect: masteredQuestionIds.map((id: string) => ({ id })),
        },
      },
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Failed to save user progress:', error);
    res.status(500).json({ error: 'Failed to save user progress' });
  }
});

// POST /api/users/:userId/progress/mastered - Mark question as mastered
router.post('/:userId/progress/mastered', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    const { questionId } = req.body;

    // Authorization check
    if (req.user.id !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    await prisma.userProgress.upsert({
      where: { userId },
      update: {
        xp: { increment: 10 }, // Reward for mastering
        masteredQuestions: {
          connect: { id: questionId },
        },
      },
      create: {
        userId,
        xp: 10,
        streakDays: 0,
        masteredQuestions: {
          connect: { id: questionId },
        },
      },
    });

    // Log activity
    await prisma.activityEvent.create({
      data: {
        userId,
        type: 'QUESTION_MASTERED',
        title: 'Question Mastered',
        description: 'Mastered a new question',
        points: 10,
        metadata: { questionId },
      },
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Failed to mark question as mastered:', error);
    res.status(500).json({ error: 'Failed to mark question as mastered' });
  }
});

// GET /api/users/:userId/daily-lesson - Get daily lesson
router.get('/:userId/daily-lesson', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Authorization check
    if (req.user.id !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    const today = new Date().toISOString().split('T')[0];
    
    let progress = await prisma.userProgress.findUnique({
      where: { userId },
    });

    if (!progress || progress.lastDailyLessonDate !== today) {
      // Generate new daily lesson
      const questions = await prisma.question.findMany({
        include: {
          lesson: true,
        },
      });

      if (questions.length === 0) {
        return res.json({ lesson: null });
      }

      // Use date as seed for reproducible randomness
      const dayNumber = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
      const randomIndex = dayNumber % questions.length;
      const selectedQuestion = questions[randomIndex];

      // Update progress
      await prisma.userProgress.upsert({
        where: { userId },
        update: {
          lastDailyLessonDate: today,
          currentDailyLessonId: selectedQuestion.id,
          dailyLessonCompleted: false,
        },
        create: {
          userId,
          xp: 0,
          streakDays: 0,
          lastDailyLessonDate: today,
          currentDailyLessonId: selectedQuestion.id,
          dailyLessonCompleted: false,
        },
      });

      return res.json({
        lesson: {
          lessonId: selectedQuestion.lesson.id,
          questionId: selectedQuestion.id,
        },
      });
    }

    // Return current daily lesson
    if (progress.currentDailyLessonId) {
      const question = await prisma.question.findUnique({
        where: { id: progress.currentDailyLessonId },
        include: { lesson: true },
      });

      if (question) {
        return res.json({
          lesson: {
            lessonId: question.lesson.id,
            questionId: question.id,
          },
        });
      }
    }

    res.json({ lesson: null });
  } catch (error) {
    console.error('Failed to get daily lesson:', error);
    res.status(500).json({ error: 'Failed to get daily lesson' });
  }
});

// POST /api/users/:userId/daily-lesson/complete - Complete daily lesson
router.post('/:userId/daily-lesson/complete', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Authorization check
    if (req.user.id !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    const today = new Date().toISOString().split('T')[0];
    
    const progress = await prisma.userProgress.findUnique({
      where: { userId },
    });

    if (!progress) {
      return res.status(404).json({ error: 'User progress not found' });
    }

    // Check if it's the same day and not already completed
    if (progress.lastDailyLessonDate === today && !progress.dailyLessonCompleted) {
      await prisma.userProgress.update({
        where: { userId },
        data: {
          dailyLessonCompleted: true,
          streakDays: { increment: 1 },
          xp: { increment: 25 }, // Bonus for daily lesson
        },
      });

      // Log activity
      await prisma.activityEvent.create({
        data: {
          userId,
          type: 'DAILY_LESSON_COMPLETED',
          title: 'Daily Lesson Completed',
          description: 'Completed today\'s daily lesson',
          points: 25,
        },
      });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Failed to complete daily lesson:', error);
    res.status(500).json({ error: 'Failed to complete daily lesson' });
  }
});

// GET /api/users/:userId/daily-lesson/pending - Check if daily lesson is pending
router.get('/:userId/daily-lesson/pending', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Authorization check
    if (req.user.id !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    const today = new Date().toISOString().split('T')[0];
    
    const progress = await prisma.userProgress.findUnique({
      where: { userId },
    });

    const hasPending = progress 
      ? progress.lastDailyLessonDate === today && !progress.dailyLessonCompleted
      : false;

    res.json({ hasPending });
  } catch (error) {
    console.error('Failed to check pending daily lesson:', error);
    res.status(500).json({ error: 'Failed to check pending daily lesson' });
  }
});

// GET /api/users/:userId/activity - Get user activity feed
router.get('/:userId/activity', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Authorization check
    if (req.user.id !== userId && req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: 'Access denied' });
    }

    const activities = await prisma.activityEvent.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50, // Limit to last 50 activities
    });

    // Convert to frontend format
    const formattedActivities = activities.map(activity => ({
      id: activity.id,
      type: activity.type,
      title: activity.title,
      description: activity.description,
      points: activity.points,
      timestamp: activity.createdAt.toISOString(),
      metadata: activity.metadata,
    }));

    res.json({ activities: formattedActivities });
  } catch (error) {
    console.error('Failed to load user activity:', error);
    res.status(500).json({ error: 'Failed to load user activity' });
  }
});

export default router;