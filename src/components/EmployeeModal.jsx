import { useState } from 'react';

const DEPTS    = ['Engineering','Design','HR','Marketing','Finance'];
const STATUSES = ['Active','Remote','On leave'];

export default function EmployeeModal({ employee, onSave, onClose }) {
  const [form, setForm] = useState(employee || {
    name:'', email:'', role:'', dept:'Engineering',
    status:'Active', salary:'', joined: new Date().toISOString().slice(0,10)
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.name || !form.email || !form.role) return alert('Name, email and role are required.');
    onSave({ ...form, salary: parseInt(form.salary) || 0 });
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
      <div style={{ background: '#fff', borderRadius: 12, padding: 24, width: 420, maxWidth: '95vw' }}>
        <h3 style={{ marginBottom: 16 }}>{employee ? 'Edit employee' : 'Add employee'}</h3>
        {[['name','Name'],['email','Email'],['role','Role']].map(([k,l]) => (
          <div key={k} style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 12, color: '#888', display: 'block', marginBottom: 4 }}>{l}</label>
            <input value={form[k]} onChange={e => set(k, e.target.value)} style={{ width: '100%', padding: '7px 10px', border: '1px solid #ddd', borderRadius: 6 }} />
          </div>
        ))}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
          <div>
            <label style={{ fontSize: 12, color: '#888', display: 'block', marginBottom: 4 }}>Department</label>
            <select value={form.dept} onChange={e => set('dept', e.target.value)} style={{ width: '100%', padding: '7px 10px', border: '1px solid #ddd', borderRadius: 6 }}>
              {DEPTS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 12, color: '#888', display: 'block', marginBottom: 4 }}>Status</label>
            <select value={form.status} onChange={e => set('status', e.target.value)} style={{ width: '100%', padding: '7px 10px', border: '1px solid #ddd', borderRadius: 6 }}>
              {STATUSES.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
          <div>
            <label style={{ fontSize: 12, color: '#888', display: 'block', marginBottom: 4 }}>Salary (₹)</label>
            <input type="number" value={form.salary} onChange={e => set('salary', e.target.value)} style={{ width: '100%', padding: '7px 10px', border: '1px solid #ddd', borderRadius: 6 }} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: '#888', display: 'block', marginBottom: 4 }}>Join date</label>
            <input type="date" value={form.joined} onChange={e => set('joined', e.target.value)} style={{ width: '100%', padding: '7px 10px', border: '1px solid #ddd', borderRadius: 6 }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{ padding: '8px 16px', borderRadius: 6, cursor: 'pointer' }}>Cancel</button>
          <button onClick={handleSave} style={{ padding: '8px 16px', borderRadius: 6, background: '#185FA5', color: '#fff', border: 'none', cursor: 'pointer' }}>
            {employee ? 'Save changes' : 'Add employee'}
          </button>
        </div>
      </div>
    </div>
  );
}