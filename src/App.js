import { useState } from 'react';
import { useEmployees } from './hooks/useEmployees';
import StatsBar from './components/StatsBar';
import EmployeeTable from './components/EmployeeTable';
import EmployeeModal from './components/EmployeeModal';

export default function App() {
  const { employees, loading, fetch, add, update, remove } = useEmployees();
  const [modal, setModal]   = useState(null); // null | 'add' | employee object
  const [search, setSearch] = useState('');
  const [dept, setDept]     = useState('');
  const [status, setStatus] = useState('');

  const filtered = employees.filter(e => {
    const q = search.toLowerCase();
    return (!q || e.name.toLowerCase().includes(q) || e.email.toLowerCase().includes(q) || e.role.toLowerCase().includes(q))
      && (!dept   || e.dept   === dept)
      && (!status || e.status === status);
  });

  const handleSave = async (data) => {
    if (modal === 'add') await add(data);
    else await update(modal.id, data);
    setModal(null);
  };

  return (
    <div style={{ maxWidth: 1100, margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600 }}>Employee directory</h1>
        <button onClick={() => setModal('add')} style={{ padding: '8px 16px', background: '#185FA5', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 500 }}>
          + Add employee
        </button>
      </div>

      <StatsBar employees={employees} />

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…" style={{ flex: 1, minWidth: 180, padding: '7px 10px', border: '1px solid #ddd', borderRadius: 6 }} />
        <select value={dept} onChange={e => setDept(e.target.value)} style={{ padding: '7px 10px', border: '1px solid #ddd', borderRadius: 6 }}>
          <option value="">All departments</option>
          {['Engineering','Design','HR','Marketing','Finance'].map(d => <option key={d}>{d}</option>)}
        </select>
        <select value={status} onChange={e => setStatus(e.target.value)} style={{ padding: '7px 10px', border: '1px solid #ddd', borderRadius: 6 }}>
          <option value="">All statuses</option>
          {['Active','Remote','On leave'].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {loading ? <p>Loading…</p> : (
        <div style={{ border: '1px solid #eee', borderRadius: 10, overflow: 'hidden' }}>
          <EmployeeTable employees={filtered} onEdit={setModal} onDelete={remove} />
          {filtered.length === 0 && <p style={{ padding: 40, textAlign: 'center', color: '#aaa' }}>No employees found.</p>}
        </div>
      )}

      {modal && (
        <EmployeeModal
          employee={modal === 'add' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}