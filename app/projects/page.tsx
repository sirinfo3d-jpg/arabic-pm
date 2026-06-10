'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useStore, calcTotal, STATUS_LABELS, STATUS_COLORS, STATUS_BG } from '../store';
import { Project } from '../types';
import Modal from '../components/Modal';
import ProjectForm from '../components/ProjectForm';

export default function ProjectsPage() {
  const { projects, team, loaded, addProject, updateProject, deleteProject } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [filter, setFilter] = useState('all');

  if (!loaded) return null;

  const filtered = filter === 'all' ? projects : projects.filter(p => p.status === filter);

  const openAdd = () => { setEditing(null); setShowModal(true); };
  const openEdit = (p: Project) => { setEditing(p); setShowModal(true); };
  const handleSave = (p: Project) => { editing ? updateProject(p) : addProject(p); setShowModal(false); };

  const filters = [
    { value: 'all', label: 'الكل' },
    { value: 'not_started', label: 'لم يبدأ' },
    { value: 'in_progress', label: 'قيد التنفيذ' },
    { value: 'completed', label: 'مكتمل' },
    { value: 'cancelled', label: 'ملغى' },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>المشاريع</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0', fontSize: '0.875rem' }}>{projects.length} مشروع</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ مشروع جديد</button>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        {filters.map(f => (
          <button key={f.value} onClick={() => setFilter(f.value)} style={{
            padding: '0.35rem 0.85rem', borderRadius: 999, fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer',
            background: filter === f.value ? 'var(--accent)' : 'var(--surface)',
            color: filter === f.value ? '#fff' : 'var(--text-secondary)',
            border: filter === f.value ? 'none' : '1px solid var(--border)',
          }}>{f.label}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>◫</div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>لا توجد مشاريع</div>
          <div style={{ fontSize: '0.875rem' }}>أنشئ مشروعاً جديداً للبدء</div>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
                {['المشروع', 'العميل', 'السعر', 'التسليم', 'الحالة', ''].map((h, i) => (
                  <th key={i} style={{ padding: '0.75rem 1rem', textAlign: 'right', fontWeight: 600, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 700 }}>
                    <Link href={`/projects/${p.id}`} style={{ color: 'var(--text-primary)', textDecoration: 'none' }}>{p.name}</Link>
                  </td>
                  <td style={{ padding: '0.85rem 1rem', color: 'var(--text-secondary)' }}>{p.clientName}</td>
                  <td style={{ padding: '0.85rem 1rem', fontWeight: 600, color: 'var(--accent)' }}>{calcTotal(p).toLocaleString('ar-EG')} ج.م</td>
                  <td style={{ padding: '0.85rem 1rem', color: 'var(--text-secondary)' }}>{p.dueDate || '—'}</td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <span className="badge" style={{ background: STATUS_BG[p.status], color: STATUS_COLORS[p.status] }}>{STATUS_LABELS[p.status]}</span>
                  </td>
                  <td style={{ padding: '0.85rem 1rem' }}>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <button className="btn-ghost" onClick={() => openEdit(p)} style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}>تعديل</button>
                      <button onClick={() => { if (confirm('حذف هذا المشروع؟')) deleteProject(p.id); }} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '0.3rem 0.6rem', cursor: 'pointer', color: 'var(--danger)', fontSize: '0.75rem' }}>حذف</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <Modal title={editing ? 'تعديل المشروع' : 'مشروع جديد'} onClose={() => setShowModal(false)}>
          <ProjectForm initial={editing || undefined} team={team} onSave={handleSave} onCancel={() => setShowModal(false)} />
        </Modal>
      )}
    </div>
  );
}
