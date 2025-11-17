// Example Node.js/Express endpoints for content pack management
// This is a blueprint for when you connect to a real API with Postgres

import express from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { validateContentPack, safeValidateContentImport, ContentPackSchema } from '../../../src/domain/content';

const router = express.Router();
const prisma = new PrismaClient();

// Middleware for authentication (implement based on your auth strategy)
const requireAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  // TODO: Implement JWT/session validation
  // For now, assume user is in req.user
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
};

// Middleware for admin role
const requireAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

// GET /api/content-packs - List all content packs
router.get('/', requireAuth, async (req, res) => {
  try {
    const { status, category } = req.query;
    
    const packs = await prisma.contentPack.findMany({
      where: {
        ...(status && { status: status as string }),
        ...(category && { category: category as string }),
      },
      include: {
        lessons: {
          include: {
            questions: true,
          },
          orderBy: { order: 'asc' },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    res.json({ packs });
  } catch (error) {
    console.error('Failed to load content packs:', error);
    res.status(500).json({ error: 'Failed to load content packs' });
  }
});

// GET /api/content-packs/:id - Get specific content pack
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const pack = await prisma.contentPack.findUnique({
      where: { id: req.params.id },
      include: {
        lessons: {
          include: {
            questions: true,
          },
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!pack) {
      return res.status(404).json({ error: 'Content pack not found' });
    }

    res.json({ pack });
  } catch (error) {
    console.error('Failed to load content pack:', error);
    res.status(500).json({ error: 'Failed to load content pack' });
  }
});

// PUT /api/content-packs - Update all content packs (bulk replace)
router.put('/', requireAdmin, async (req, res) => {
  try {
    const { packs } = req.body;
    
    if (!Array.isArray(packs)) {
      return res.status(400).json({ error: 'Packs must be an array' });
    }

    // Validate all packs
    const validatedPacks = packs.map(pack => validateContentPack(pack));

    // Transaction to replace all content
    await prisma.$transaction(async (tx) => {
      // Delete existing content
      await tx.question.deleteMany();
      await tx.lesson.deleteMany();
      await tx.contentPack.deleteMany();

      // Create new content
      for (const pack of validatedPacks) {
        await tx.contentPack.create({
          data: {
            id: pack.id,
            name: pack.name,
            description: pack.description,
            version: pack.version,
            status: pack.status,
            category: pack.category,
            tags: pack.tags,
            metadata: pack.metadata,
            updatedBy: req.user.id,
            lessons: {
              create: pack.lessons.map(lesson => ({
                id: lesson.id,
                title: lesson.title,
                description: lesson.description,
                order: lesson.order,
                estimatedMinutes: lesson.estimatedMinutes,
                tags: lesson.tags,
                questions: {
                  create: lesson.questions.map(question => ({
                    id: question.id,
                    type: question.type,
                    prompt: question.prompt,
                    answer: question.answer,
                    options: question.options || [],
                    explanation: question.explanation,
                    difficulty: question.difficulty,
                    tags: question.tags,
                  })),
                },
              })),
            },
          },
        });
      }
    });

    // Log activity
    await prisma.activityEvent.create({
      data: {
        userId: req.user.id,
        type: 'CONTENT_IMPORTED',
        title: 'Content Packs Updated',
        description: `Updated ${validatedPacks.length} content pack(s)`,
        metadata: { packCount: validatedPacks.length },
      },
    });

    res.json({ success: true, message: `Updated ${validatedPacks.length} content pack(s)` });
  } catch (error) {
    console.error('Failed to update content packs:', error);
    res.status(500).json({ error: 'Failed to update content packs' });
  }
});

// POST /api/content-packs/import - Import content packs (merge with existing)
router.post('/import', requireAdmin, async (req, res) => {
  try {
    const { packs } = req.body;
    
    if (!Array.isArray(packs)) {
      return res.status(400).json({ error: 'Packs must be an array' });
    }

    // Validate all packs
    const validatedPacks = packs.map(pack => {
      const result = safeValidateContentPack(pack);
      if (!result.success) {
        throw new Error(`Invalid pack ${pack.id}: ${result.error.message}`);
      }
      return result.data;
    });

    let imported = 0;
    let updated = 0;

    // Process each pack
    for (const pack of validatedPacks) {
      const existing = await prisma.contentPack.findUnique({
        where: { id: pack.id },
      });

      if (existing) {
        // Update existing pack
        await prisma.contentPack.update({
          where: { id: pack.id },
          data: {
            name: pack.name,
            description: pack.description,
            version: pack.version,
            status: pack.status,
            category: pack.category,
            tags: pack.tags,
            metadata: pack.metadata,
            updatedBy: req.user.id,
            // Note: For lessons/questions, you'd need more complex upsert logic
          },
        });
        updated++;
      } else {
        // Create new pack
        await prisma.contentPack.create({
          data: {
            id: pack.id,
            name: pack.name,
            description: pack.description,
            version: pack.version,
            status: pack.status,
            category: pack.category,
            tags: pack.tags,
            metadata: pack.metadata,
            updatedBy: req.user.id,
            lessons: {
              create: pack.lessons.map(lesson => ({
                id: lesson.id,
                title: lesson.title,
                description: lesson.description,
                order: lesson.order,
                estimatedMinutes: lesson.estimatedMinutes,
                tags: lesson.tags,
                questions: {
                  create: lesson.questions.map(question => ({
                    id: question.id,
                    type: question.type,
                    prompt: question.prompt,
                    answer: question.answer,
                    options: question.options || [],
                    explanation: question.explanation,
                    difficulty: question.difficulty,
                    tags: question.tags,
                  })),
                },
              })),
            },
          },
        });
        imported++;
      }
    }

    // Log activity
    await prisma.activityEvent.create({
      data: {
        userId: req.user.id,
        type: 'CONTENT_IMPORTED',
        title: 'Content Packs Imported',
        description: `Imported ${imported} new, updated ${updated} existing pack(s)`,
        metadata: { imported, updated },
      },
    });

    res.json({ 
      success: true, 
      message: `Successfully imported ${imported} new and updated ${updated} existing content pack(s)`,
      imported,
      updated
    });
  } catch (error) {
    console.error('Failed to import content packs:', error);
    res.status(400).json({ 
      success: false, 
      message: error instanceof Error ? error.message : 'Import failed' 
    });
  }
});

// POST /api/content-packs/reset-demo - Reset to demo data
router.post('/reset-demo', requireAdmin, async (req, res) => {
  try {
    // This would reset to your demo content
    // Implementation depends on your demo data structure
    
    await prisma.$transaction(async (tx) => {
      // Clear existing data
      await tx.userProgress.deleteMany();
      await tx.activityEvent.deleteMany();
      await tx.question.deleteMany();
      await tx.lesson.deleteMany();
      await tx.contentPack.deleteMany();
      
      // Re-insert demo data
      // TODO: Insert your DEMO_PACK converted to database format
    });

    // Log activity
    await prisma.activityEvent.create({
      data: {
        userId: req.user.id,
        type: 'CONTENT_IMPORTED',
        title: 'Demo Data Reset',
        description: 'Reset all content to demo data',
      },
    });

    res.json({ success: true, message: 'Demo data has been reset' });
  } catch (error) {
    console.error('Failed to reset demo data:', error);
    res.status(500).json({ error: 'Failed to reset demo data' });
  }
});

// DELETE /api/admin/clear-all - Clear all data (dangerous!)
router.delete('/admin/clear-all', requireAdmin, async (req, res) => {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.activityEvent.deleteMany();
      await tx.userProgress.deleteMany();
      await tx.question.deleteMany();
      await tx.lesson.deleteMany();
      await tx.contentPack.deleteMany();
      // Note: Be careful about deleting users - you might want to keep them
    });

    // Log activity (this will be the last one before deletion)
    await prisma.activityEvent.create({
      data: {
        userId: req.user.id,
        type: 'CONTENT_IMPORTED',
        title: 'All Data Cleared',
        description: 'WARNING: All training data has been permanently deleted',
      },
    });

    res.json({ success: true, message: 'All data has been cleared' });
  } catch (error) {
    console.error('Failed to clear all data:', error);
    res.status(500).json({ error: 'Failed to clear all data' });
  }
});

// GET /api/admin/stats - Get system statistics
router.get('/admin/stats', requireAuth, async (req, res) => {
  try {
    const [totalPacks, totalLessons, totalQuestions, totalUsers] = await Promise.all([
      prisma.contentPack.count(),
      prisma.lesson.count(),
      prisma.question.count(),
      prisma.user.count({ where: { isActive: true } }),
    ]);

    res.json({
      totalPacks,
      totalLessons,
      totalQuestions,
      totalUsers,
    });
  } catch (error) {
    console.error('Failed to get system stats:', error);
    res.status(500).json({ error: 'Failed to get system stats' });
  }
});

export default router;