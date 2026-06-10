'use client';
import { useState } from 'react';
import { useStore, uid } from '../store';
import { TeamMember } from '../types';
import Modal from '../components/Modal';

const empty = (): TeamMember => ({ id: uid(), name: '', specialization: '', phone: '' });

export default function TeamPage() {
  const { team, loaded, addTeamMember, updateTeamMember, deleteTeamMember } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [form, setForm] = useState<TeamMember>(empty());

  if (!loaded) return null;

  const openAdd = () => { setForm(empty()); setEditing(null); setShowModal(true); };
  const openEdit = (m: TeamMember) => { setForm({ ...m }); setEditing(m); setShowModal(true); };

  const handleSave = () => {
    if (!form.name) return alert('الاسم مطلوب');
    if (editing) updateTeamMember(form); else addTeamMember(form);
    setShowModal(false);
  };

  const set = (k: keyof TeamMember, v: string) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>الفريق</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0', fontSize: '0.875rem' }}>{team.length} عضو</p>
        </div>
        <button className="btn-primary" onClick={openAdd}>+ إضافة عضو</button>
      </div>

      {team.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>◎</div>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>لا يوجد أعضاء في الفريق</div>
          <div style={{ fontSize: '0.875rem' }}>أضف أعضاء الفريق لتعيينهم للمشاريع</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
          {team.map(m => (
            <div key={m.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.125rem', flexShrink: 0 }}>
                  {m.name[0]}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9375rem' }}>{m.name}</div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: 2 }}>{m.specialization || '—'}</div>
                </div>
              </div>
              {m.phone && (
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', direction: 'ltr', textAlign: 'right' }}>{m.phone}</div>
              )}
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <button className="btn-ghost" onClick={() => openEdit(m)} style={{ flex: 1, fontSize: '0.8rem' }}>تعديل</button>
                <button onClick={() => { if (confirm('حذف هذا العضو؟')) deleteTeamMember(m.id); }} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 8, padding: '0.4rem 0.75rem', cursor: 'pointer', color: 'var(--danger)', fontSize: '0.8rem' }}>حذف</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <Modal title={editing ? 'تعديل عضو' : 'إضافة عضو'} onClose={() => setShowModal(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div><label>الاسم</label><input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="اسم العضو" /></div>
            <div><label>التخصص</label><input className="input" value={form.specialization} onChange={e => set('specialization', e.target.value)} placeholder="مثال: مطور ويب" /></div>
            <div><label>رقم الهاتف</label><input className="input" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="05xxxxxxxx" dir="ltr" /></div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn-primary" onClick={handleSave}>حفظ</button>
              <button className="btn-ghost" onClick={() => setShowModal(false)}>إلغاء</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
