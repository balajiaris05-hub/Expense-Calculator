type ChartItem = {
  name: string;
  value: number;
};

type Props = {
  data: ChartItem[];
  money: (value: number) => string;
};

const colors = [
  "#ee785a",
  "#4d8df5",
  "#8d75d8",
  "#e778a2",
  "#42ad83",
  "#999b98",
];

export function ExpenseChart({ data, money }: Props) {
  const active = data.filter((item) => item.value > 0);
  const total = active.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="chart">
      <div className="section-title">
        <div>
          <small>SPENDING BREAKDOWN</small>
          <h2>By category</h2>
        </div>
        <span>This month</span>
      </div>

      {active.length ? (
        <>
          <div className="bar-chart">
            {active.map((item, index) => (
              <div className="bar-row" key={item.name}>
                <span>{item.name}</span>
                <div>
                  <i
                    style={{
                      width: `${Math.max(4, (item.value / total) * 100)}%`,
                      background: colors[index % colors.length],
                    }}
                  />
                </div>
                <b>{money(item.value)}</b>
              </div>
            ))}
          </div>
          <div className="chart-total">
            <b>{money(total)}</b>
            <small>total tracked</small>
          </div>
        </>
      ) : (
        <div className="empty">Add an expense to see your chart.</div>
      )}
    </section>
  );
}
