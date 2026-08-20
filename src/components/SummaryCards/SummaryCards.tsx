type CategoryTotal = {
  name: string;
  value: number;
};

type Props = {
  total: number;
  count: number;
  top: CategoryTotal;
  money: (value: number) => string;
};

export function SummaryCards({ total, count, top, money }: Props) {
  return (
    <div className="cards">
      <article>
        <span className="card-icon orange">↗</span>
        <div>
          <small>Total spent</small>
          <strong>{money(total)}</strong>
          <em>All recorded spending ↗</em>
        </div>
      </article>
      <article>
        <span className="card-icon blue">▤</span>
        <div>
          <small>Transactions</small>
          <strong>{count}</strong>
          <em>Expense entries ↗</em>
        </div>
      </article>
      <article>
        <span className="card-icon yellow">◎</span>
        <div>
          <small>Top category</small>
          <strong>{top.name}</strong>
          <em>{money(top.value)} spent ↗</em>
        </div>
      </article>
    </div>
  );
}
