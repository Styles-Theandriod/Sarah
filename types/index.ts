// types/index.ts
export type User = {
  id: string;
  name: string;
};

export type SavingGoal = {
  id: string;
  title: string;
  target: number;
  saved: number;
  createdAt: number;
};
