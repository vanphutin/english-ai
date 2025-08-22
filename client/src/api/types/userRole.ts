export const UserRole = {
  Student: "student",
  Teacher: "teacher",
  Admin: "admin",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];
