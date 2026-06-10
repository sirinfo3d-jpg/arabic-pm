'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'الرئيسية', icon: '⊞' },
  { href: '/projects', label: 'المشاريع', icon: '◫' },
  { href: '/team', label: 'الفريق', icon: '◎' },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside style={{ width: 220, background: 'var(--surface)', borderLeft: '1px solid var(--border)', minHeight: '100vh', display: 'flex', flexDirection: 'column', padding: '1.5rem 1rem', gap: 4, flexShrink: 0 }}>
      <div style={{ marginBottom: '2rem', padding: '0 0.5rem' }}>
        <div style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--accent)' }}>مشاريعي</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 2 }}>إدارة المشاريع</div>
      </div>
      {links.map(l => (
        <Link key={l.href} href={l.href} style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '0.6rem 0.75rem',
          borderRadius: 8, textDecoration: 'none', fontWeight: 600, fontSize: '0.875rem',
          background: path === l.href ? 'var(--accent-light)' : 'transparent',
          color: path === l.href ? 'var(--accent)' : 'var(--text-secondary)',
          transition: 'background 0.15s',
        }}>
          <span style={{ fontSize: '1rem' }}>{l.icon}</span>
          {l.label}
        </Link>
      ))}
    </aside>
  );
}
