import { useEffect, useMemo, useState } from "react";
import { ExpenseChart } from "./components/ExpenseChart/ExpenseChart";
import { ExpenseForm } from "./components/ExpenseForm/ExpenseForm";
import { ExpenseList } from "./components/ExpenseList/ExpenseList";
import { SummaryCards } from "./components/SummaryCards/SummaryCards";
import type { Category, Expense } from "./types";
import "./App.css";

const KEY = "paisa-expenses-v2";
const categories: Category[] = [
  "Food",
  "Travel",
  "Bills",
  "Shopping",
  "Health",
  "Others",
];
const today = new Date().toISOString().slice(0, 10);
const demo: Expense[] = [
  {
    id: "1",
    amount: 260,
    category: "Food",
    date: today,
    note: "Lunch at work",
  },
  {
    id: "2",
    amount: 850,
    category: "Travel",
    date: "2026-08-17",
    note: "Cab to airport",
  },
  {
    id: "3",
    amount: 1499,
    category: "Bills",
    date: "2026-08-15",
    note: "Mobile and internet",
  },
];

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const readExpenses = (): Expense[] => {
  try {
    const saved = localStorage.getItem(KEY);
    return saved ? (JSON.parse(saved) as Expense[]) : demo;
  } catch {
    localStorage.removeItem(KEY);
    return demo;
  }
};

export default function App() {
  const [expenses, setExpenses] = useState(readExpenses);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(expenses));
  }, [expenses]);

  const shown = useMemo(
    () =>
      expenses
        .filter((item) => category === "All" || item.category === category)
        .filter((item) =>
          `${item.note} ${item.category}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .sort((first, second) =>
          sort === "newest"
            ? second.date.localeCompare(first.date)
            : second.amount - first.amount,
        ),
    [category, expenses, query, sort],
  );

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  const categoryTotals = categories.map((name) => ({
    name,
    value: expenses
      .filter((item) => item.category === name)
      .reduce((sum, item) => sum + item.amount, 0),
  }));

  const add = (expense: Omit<Expense, "id">) => {
    setExpenses((items) => [{ ...expense, id: crypto.randomUUID() }, ...items]);
    setOpen(false);
  };

  const remove = (id: string) => {
    setExpenses((items) => items.filter((item) => item.id !== id));
  };

  const topCategory = categoryTotals.reduce(
    (top, item) => (item.value > top.value ? item : top),
    { name: "None", value: 0 },
  );

  return (
    <div className="page">
      <header>
        <div className="date">
          ▣{" "}
          {new Date().toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric",
          })}
        </div>
        <button className="add" onClick={() => setOpen(true)}>
          ＋ Add expense
        </button>
      </header>

      <section className="hero">
        <div>
          <small>EXPENSE TRACKER</small>
          <h1>Expences Handle Easlily</h1>
          <p>track you expences</p>
        </div>
        <div className="hero-total">
          <span>Total spent</span>
          <strong>{money(total)}</strong>
          <small>{expenses.length} transactions</small>
        </div>
      </section>

      <SummaryCards
        total={total}
        count={expenses.length}
        top={topCategory}
        money={money}
      />

      <main>
        <section className="expenses-panel">
          <div className="section-title">
            <div>
              <small>YOUR ACTIVITY</small>
              <h2>Recent expenses</h2>
            </div>
            <span>{shown.length} results</span>
          </div>

          <div className="controls">
            <div className="search">
              ⌕
              <input
                placeholder="Search notes or categories"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <div className="select-wrap">
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option>All</option>
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <span>⌄</span>
            </div>
            <button
              className="sort"
              onClick={() => setSort(sort === "newest" ? "amount" : "newest")}
            >
              ↕ {sort === "newest" ? "Newest" : "Highest"}
            </button>
          </div>

          <ExpenseList expenses={shown} money={money} remove={remove} />
        </section>

        <aside>
          <ExpenseChart data={categoryTotals} money={money} />
        </aside>
      </main>

      {open && (
        <ExpenseForm
          categories={categories}
          close={() => setOpen(false)}
          submit={add}
        />
      )}
    </div>
  );
}
