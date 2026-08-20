export type Category =
  "Food" | "Travel" | "Bills" | "Shopping" | "Health" | "Others";
export type Expense = {
  id: string;
  amount: number;
  category: Category;
  date: string;
  note: string;
};
