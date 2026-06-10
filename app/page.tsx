'use client';
import { useStore, calcTotal, STATUS_LABELS, STATUS_COLORS, STATUS_BG } from './store';

export default function Dashboard() {
  const { projects, team, loaded } = useStore();
  if (!loaded) return null;

  const total = projects.length;
  const inProgress = projects.filter(p => p.status === 'in_progress').length;
  const completed = projects.filter(p => p.status === 'completed').length;
  const revenue = projects.filter(p => p.status === 'completed').reduce((s, p) => s + calcTotal(p), 0);

  const stats = [
    { label: 'إجمالي المشاريع', value: total, color: '#3B6FFF', bg: '#EEF2FF', icon: '◫' },
    { label: 'قيد التنفيذ', value: inProgress, color: '#F59E0B', bg: '#FFFBEB', icon: '⟳' },
    { label: 'مكتملة', value: completed, color: '#10B981', bg: '#ECFDF5', icon: '✓' },
    { label: 'الإيرادات المحققة', value: `${revenue.toLocaleString('ar-EG')} ج.م`, color: '#8B5CF6', bg: '#F5F3FF', icon: '◈' },
  ];

  const recent = [...projects].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>لوحة التحكم</h1>
        <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0', fontSize: '0.875rem' }}>مرحباً بك في نظام إدارة المشاريع</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {stats.map(s => (
          <div key={s.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: s.bg, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.375rem', flexShrink: 0 }}>
              {s.icon}
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: s.color, lineHeight: 1.2 }}>{s.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 2 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9375rem' }}>آخر المشاريع</div>
          {recent.length === 0 ? (
            <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem', fontSize: '0.875rem' }}>لا توجد مشاريع بعد</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ color: 'var(--text-secondary)', borderBottom: '1px solid var(--border)' }}>
                  {['المشروع', 'العميل', 'التسليم', 'الحالة'].map(h => (
                    <th key={h} style={{ padding: '0.5rem 0.75rem', textAlign: 'right', fontWeight: 600, fontSize: '0.8rem' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '0.6rem 0.75rem', fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: '0.6rem 0.75rem', color: 'var(--text-secondary)' }}>{p.clientName}</td>
                    <td style={{ padding: '0.6rem 0.75rem', color: 'var(--text-secondary)' }}>{p.dueDate || '—'}</td>
                    <td style={{ padding: '0.6rem 0.75rem' }}>
                      <span className="badge" style={{ background: STATUS_BG[p.status], color: STATUS_COLORS[p.status] }}>{STATUS_LABELS[p.status]}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.9375rem' }}>الفريق ({team.length})</div>
          {team.length === 0 ? (
            <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '1.5rem', fontSize: '0.875rem' }}>لا يوجد أعضاء بعد</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {team.slice(0, 5).map(m => (
                <div key={m.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--accent-light)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem', flexShrink: 0 }}>
                    {m.name[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{m.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{m.specialization}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
