'use client';
import { useState } from 'react';
import { Project, PricingTask, TeamMember } from '../types';
import { uid } from '../store';

interface Props {
  initial?: Partial<Project>;
  team: TeamMember[];
  onSave: (p: Project) => void;
  onCancel: () => void;
}

const emptyProject = (): Project => ({
  id: uid(), name: '', clientName: '', clientPhone: '', startDate: '', dueDate: '',
  status: 'not_started', driveLink: '', notes: '', pricingType: 'fixed',
  fixedPrice: 0, tasks: [], teamMemberIds: [], createdAt: new Date().toISOString(),
});

export default function ProjectForm({ initial, team, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Project>({ ...emptyProject(), ...initial });
  const [taskName, setTaskName] = useState('');
  const [taskPrice, setTaskPrice] = useState('');

  const set = (k: keyof Project, v: unknown) => setForm(f => ({ ...f, [k]: v }));

  const addTask = () => {
    if (!taskName || !taskPrice) return;
    const t: PricingTask = { id: uid(), name: taskName, price: parseFloat(taskPrice) || 0 };
    set('tasks', [...form.tasks, t]);
    setTaskName(''); setTaskPrice('');
  };

  const removeTask = (id: string) => set('tasks', form.tasks.filter(t => t.id !== id));

  const toggleMember = (id: string) => {
    const ids = form.teamMemberIds.includes(id)
      ? form.teamMemberIds.filter(x => x !== id)
      : [...form.teamMemberIds, id];
    set('teamMemberIds', ids);
  };

  const total = form.pricingType === 'fixed' ? form.fixedPrice : form.tasks.reduce((s, t) => s + t.price, 0);

  const handleSubmit = () => {
    if (!form.name || !form.clientName) return alert('اسم المشروع والعميل مطلوبان');
    onSave(form);
  };

  const fg = (label: string, children: React.ReactNode) => (
    <div style={{ marginBottom: '1rem' }}>
      <label>{label}</label>
      {children}
    </div>
  );

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 1rem' }}>
        {fg('اسم المشروع', <input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="اسم المشروع" />)}
        {fg('اسم العميل', <input className="input" value={form.clientName} onChange={e => set('clientName', e.target.value)} placeholder="اسم العميل" />)}
        {fg('هاتف العميل', <input className="input" value={form.clientPhone} onChange={e => set('clientPhone', e.target.value)} placeholder="05xxxxxxxx" dir="ltr" />)}
        {fg('الحالة', (
          <select className="input" value={form.status} onChange={e => set('status', e.target.value)}>
            <option value="not_started">لم يبدأ</option>
            <option value="in_progress">قيد التنفيذ</option>
            <option value="completed">مكتمل</option>
            <option value="cancelled">ملغى</option>
          </select>
        ))}
        {fg('تاريخ البدء', <input className="input" type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} />)}
        {fg('تاريخ التسليم', <input className="input" type="date" value={form.dueDate} onChange={e => set('dueDate', e.target.value)} />)}
      </div>

      {fg('رابط Google Drive', <input className="input" value={form.driveLink} onChange={e => set('driveLink', e.target.value)} placeholder="https://drive.google.com/..." dir="ltr" />)}
      {fg('ملاحظات', <textarea className="input" value={form.notes} onChange={e => set('notes', e.target.value)} rows={2} placeholder="أي ملاحظات..." />)}

      {/* Pricing */}
      <div style={{ marginBottom: '1rem' }}>
        <label>نوع التسعير</label>
        <div style={{ display: 'flex', gap: 12, marginBottom: '0.75rem' }}>
          {(['fixed', 'tasks'] as const).map(t => (
            <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontWeight: 500, color: 'var(--text-primary)', marginBottom: 0 }}>
              <input type="radio" checked={form.pricingType === t} onChange={() => set('pricingType', t)} />
              {t === 'fixed' ? 'سعر ثابت' : 'مهام متعددة'}
            </label>
          ))}
        </div>
        {form.pricingType === 'fixed' ? (
          <input className="input" type="number" value={form.fixedPrice || ''} onChange={e => set('fixedPrice', parseFloat(e.target.value) || 0)} placeholder="0.00" dir="ltr" />
        ) : (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
              <input className="input" value={taskName} onChange={e => setTaskName(e.target.value)} placeholder="اسم المهمة" style={{ flex: 2 }} />
              <input className="input" type="number" value={taskPrice} onChange={e => setTaskPrice(e.target.value)} placeholder="السعر" style={{ flex: 1 }} dir="ltr" />
              <button className="btn-primary" onClick={addTask} style={{ whiteSpace: 'nowrap' }}>+ إضافة</button>
            </div>
            {form.tasks.map(t => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.4rem 0.6rem', background: 'var(--bg)', borderRadius: 6, marginBottom: 4 }}>
                <span style={{ fontSize: '0.875rem' }}>{t.name}</span>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--accent)' }}>{t.price.toLocaleString('ar-EG')} ج.م</span>
                  <button onClick={() => removeTask(t.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', fontSize: '1rem' }}>×</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ marginTop: 8, textAlign: 'left', fontSize: '0.9375rem', fontWeight: 700, color: 'var(--accent)' }}>
          الإجمالي: {total.toLocaleString('ar-EG')} ج.م
        </div>
      </div>

      {/* Team */}
      {team.length > 0 && (
        <div style={{ marginBottom: '1.5rem' }}>
          <label>أعضاء الفريق</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {team.map(m => {
              const sel = form.teamMemberIds.includes(m.id);
              return (
                <button key={m.id} onClick={() => toggleMember(m.id)} style={{
                  padding: '0.35rem 0.75rem', borderRadius: 999, fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer',
                  border: `2px solid ${sel ? 'var(--accent)' : 'var(--border)'}`,
                  background: sel ? 'var(--accent-light)' : 'var(--surface)',
                  color: sel ? 'var(--accent)' : 'var(--text-secondary)',
                }}>
                  {m.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-start', gap: 8 }}>
        <button className="btn-primary" onClick={handleSubmit}>حفظ المشروع</button>
        <button className="btn-ghost" onClick={onCancel}>إلغاء</button>
      </div>
    </div>
  );
}
