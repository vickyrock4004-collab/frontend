export default function EmployeeTable({ employees, onEdit, onDelete }) {
  const initials = n => n.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
      <thead>
        <tr style={{ borderBottom: '1px solid #eee' }}>
          {['Employee','Department','Role','Joined','Status','Salary',''].map(h => (
            <th key={h} style={{ padding: '8px 10px', textAlign: 'left', color: '#888', fontWeight: 500 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {employees.map(emp => (
          <tr key={emp.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
            <td style={{ padding: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#e6f1fb', color: '#0c447c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>
                  {initials(emp.name)}
                </div>
                <div>
                  <div style={{ fontWeight: 500 }}>{emp.name}</div>
                  <div style={{ fontSize: 11, color: '#999' }}>{emp.email}</div>
                </div>
              </div>
            </td>
            <td style={{ padding: '10px' }}>{emp.dept}</td>
            <td style={{ padding: '10px', color: '#666' }}>{emp.role}</td>
            <td style={{ padding: '10px', color: '#aaa' }}>{new Date(emp.joined).toLocaleDateString('en-IN')}</td>
            <td style={{ padding: '10px' }}>{emp.status}</td>
            <td style={{ padding: '10px' }}>₹{emp.salary.toLocaleString('en-IN')}</td>
            <td style={{ padding: '10px', textAlign: 'right' }}>
              <button onClick={() => onEdit(emp)} style={{ marginRight: 6, cursor: 'pointer' }}>Edit</button>
              <button onClick={() => onDelete(emp.id)} style={{ cursor: 'pointer', color: 'red' }}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}