'use client';
import { useState, use } from 'react';
import Link from 'next/link';
import { useStore, calcTotal, STATUS_LABELS, STATUS_COLORS, STATUS_BG } from '../../store';
import Modal from '../../components/Modal';
import ProjectForm from '../../components/ProjectForm';
import { Project } from '../../types';

export default function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { projects, team, loaded, updateProject } = useStore();
  const [editing, setEditing] = useState(false);

  if (!loaded) return null;
  const p = projects.find(x => x.id === id);
  if (!p) return <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>المشروع غير موجود. <Link href="/projects">عودة</Link></div>;

  const members = team.filter(m => p.teamMemberIds.includes(m.id));
  const total = calcTotal(p);

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="card" style={{ marginBottom: '1rem' }}>
      <div style={{ fontWeight: 700, fontSize: '0.9375rem', marginBottom: '1rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>{title}</div>
      {children}
    </div>
  );

  const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.4rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.875rem' }}>
      <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
      <span style={{ fontWeight: 600 }}>{value}</span>
    </div>
  );

  return (
    <div style={{ maxWidth: 800 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '2rem' }}>
        <Link href="/projects" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.875rem' }}>← المشاريع</Link>
        <span style={{ color: 'var(--border)' }}>/</span>
        <span style={{ fontWeight: 700 }}>{p.name}</span>
        <span className="badge" style={{ background: STATUS_BG[p.status], color: STATUS_COLORS[p.status], marginRight: 'auto' }}>{STATUS_LABELS[p.status]}</span>
        <button className="btn-primary" onClick={() => setEditing(true)} style={{ fontSize: '0.8rem' }}>تعديل</button>
      </div>

      <Section title="معلومات العميل">
        <Row label="اسم العميل" value={p.clientName} />
        <Row label="رقم الهاتف" value={<span dir="ltr">{p.clientPhone || '—'}</span>} />
        <Row label="تاريخ البدء" value={p.startDate || '—'} />
        <Row label="تاريخ التسليم" value={p.dueDate || '—'} />
      </Section>

      <Section title="التسعير">
        {p.pricingType === 'fixed' ? (
          <Row label="السعر الثابت" value={<span style={{ color: 'var(--accent)' }}>{total.toLocaleString('ar-EG')} ج.م</span>} />
        ) : (
          <>
            {p.tasks.map(t => <Row key={t.id} label={t.name} value={`${t.price.toLocaleString('ar-EG')} ج.م`} />)}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', fontSize: '0.9375rem', fontWeight: 800 }}>
              <span>الإجمالي</span>
              <span style={{ color: 'var(--accent)' }}>{total.toLocaleString('ar-EG')} ج.م</span>
            </div>
          </>
        )}
      </Section>

      {members.length > 0 && (
        <Section title="أعضاء الفريق">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {members.map(m => (
              <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem', flexShrink: 0 }}>
                  {m.name[0]}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{m.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{m.specialization}</div>
                </div>
                {m.phone && <span style={{ marginRight: 'auto', fontSize: '0.8125rem', color: 'var(--text-secondary)', direction: 'ltr' }}>{m.phone}</span>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {(p.driveLink || p.notes) && (
        <Section title="تفاصيل إضافية">
          {p.driveLink && (
            <Row label="Google Drive" value={
              <a href={p.driveLink} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontSize: '0.8125rem' }}>فتح الرابط ↗</a>
            } />
          )}
          {p.notes && (
            <div style={{ marginTop: 8 }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 4 }}>ملاحظات</div>
              <div style={{ fontSize: '0.875rem', lineHeight: 1.7, background: 'var(--bg)', borderRadius: 8, padding: '0.75rem' }}>{p.notes}</div>
            </div>
          )}
        </Section>
      )}

      {editing && (
        <Modal title="تعديل المشروع" onClose={() => setEditing(false)}>
          <ProjectForm initial={p} team={team} onSave={(updated: Project) => { updateProject(updated); setEditing(false); }} onCancel={() => setEditing(false)} />
        </Modal>
      )}
    </div>
  );
}
