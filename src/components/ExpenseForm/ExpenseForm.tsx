import { useState } from "react";
import type { Category, Expense } from "../../types";

type Props = {
  categories: Category[];
  close: () => void;
  submit: (expense: Omit<Expense, "id">) => void;
};

export function ExpenseForm({ categories, close, submit }: Props) {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [category, setCategory] = useState<Category>("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const save = (event: React.FormEvent) => {
    event.preventDefault();

    if (Number(amount) > 0 && note.trim()) {
      submit({
        amount: Number(amount),
        note: note.trim(),
        category,
        date,
      });
    }
  };

  return (
    <div
      className="overlay"
      onMouseDown={(event) => event.target === event.currentTarget && close()}
    >
      <form className="form" onSubmit={save}>
        <div className="form-top">
          <div>
            <small>NEW ENTRY</small>
            <h2>Add expense</h2>
          </div>
          <button type="button" onClick={close}>
            ×
          </button>
        </div>

        <label>
          Amount (INR)
          <input
            autoFocus
            type="number"
            min="1"
            placeholder="0"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
        </label>

        <div className="form-row">
          <label>
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as Category)}
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Date
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </label>
        </div>

        <label>
          Note
          <input
            placeholder="What did you spend on?"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            required
          />
        </label>

        <button className="save" type="submit">
          Save expense
        </button>
      </form>
    </div>
  );
}
