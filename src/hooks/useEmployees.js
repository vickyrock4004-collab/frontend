import { useState, useEffect, useCallback } from 'react';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from '../api';

export function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading]     = useState(true);

  const fetch = useCallback(async (params = {}) => {
    setLoading(true);
    const { data } = await getEmployees(params);
    setEmployees(data.results ?? data);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const add    = async (d) => { const { data } = await createEmployee(d); setEmployees(p => [data, ...p]); };
  const update = async (id, d) => { const { data } = await updateEmployee(id, d); setEmployees(p => p.map(e => e.id === id ? data : e)); };
  const remove = async (id) => { await deleteEmployee(id); setEmployees(p => p.filter(e => e.id !== id)); };

  return { employees, loading, fetch, add, update, remove };
}