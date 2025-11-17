export type ActivityType = "lesson" | "streak" | "badge";

export type ActivityItem = {
  id: string;
  type: ActivityType;
  title: string;
  description?: string;
  time: string;
  timestamp?: string;
};