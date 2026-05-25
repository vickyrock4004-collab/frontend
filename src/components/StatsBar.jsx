export default function StatsBar({ employees }) {
  const active  = employees.filter(e => e.status === 'Active').length;
  const remote  = employees.filter(e => e.status === 'Remote').length;
  const depts   = new Set(employees.map(e => e.dept)).size;
  const avgSal  = employees.length
    ? Math.round(employees.reduce((s, e) => s + e.salary, 0) / employees.length)
    : 0;

  const cards = [
    { label: 'Total',       value: employees.length },
    { label: 'Active',      value: active },
    { label: 'Remote',      value: remote },
    { label: 'Departments', value: depts },
    { label: 'Avg Salary',  value: `₹${avgSal.toLocaleString('en-IN')}` },
  ];

  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
      {cards.map(c => (
        <div key={c.label} style={{ flex: 1, minWidth: 100, background: '#f5f5f5', borderRadius: 8, padding: '12px 16px' }}>
          <div style={{ fontSize: 11, textTransform: 'uppercase', color: '#888', marginBottom: 4 }}>{c.label}</div>
          <div style={{ fontSize: 22, fontWeight: 600 }}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}