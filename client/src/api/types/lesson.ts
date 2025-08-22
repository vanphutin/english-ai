export type LessonLevel = "beginner" | "medium" | "advanced";

export interface Lesson {
  id: number;
  folder_id: number;
  title: string;
  text: string;
  level: LessonLevel;
  created_at: string;
  updated_at: string;
}
