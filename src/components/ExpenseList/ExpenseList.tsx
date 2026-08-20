import type { Expense } from "../../types";

type Props = {
  expenses: Expense[];
  money: (value: number) => string;
  remove: (id: string) => void;
};

export function ExpenseList({ expenses, money, remove }: Props) {
  if (!expenses.length) {
    return (
      <div className="empty">
        <b>No expenses found</b>
        <span>Try another search or add a new expense.</span>
      </div>
    );
  }

  return (
    <div>
      {expenses.map((item) => (
        <div className="expense" key={item.id}>
          <span className={`expense-icon ${item.category.toLowerCase()}`}>
            {item.category.slice(0, 1)}
          </span>
          <div className="expense-text">
            <b>{item.note}</b>
            <small>
              {item.category} ·{" "}
              {new Date(`${item.date}T12:00:00`).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
              })}
            </small>
          </div>
          <strong>{money(item.amount)}</strong>
          <button
            aria-label={`Delete ${item.note}`}
            onClick={() => remove(item.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
