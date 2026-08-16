import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuthStore } from '../../features/auth/authStore';
import { getCurrentUser } from '../../features/auth/api';
import { useToast } from '../../hooks/useToast';
import { useNotificationStore } from '../../features/notifications/notificationStore';
import { useThemeStore } from '../../app/themeStore';
import { Button } from '../ui/Button';
import { Icon } from './Icons';
import { NotificationPanel } from '../../features/notifications/NotificationPanel';

const links = [
  { to: '/dashboard', label: 'Overview', icon: 'grid' as const },
  { to: '/board', label: 'Sprint board', icon: 'board' as const },
  { to: '/analytics', label: 'Analytics', icon: 'chart' as const },
];

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout, simulateExpiry } = useAuthStore();
  const toast = useToast();
  const unread = useNotificationStore((s) => s.notifications.filter((n) => !n.read).length);
  const { theme, toggle } = useThemeStore();
  const location = useLocation();
  const title = location.pathname === '/board' ? 'Sprint board' : location.pathname === '/analytics' ? 'Analytics' : 'Overview';

  const Sidebar = () => <aside className={`${mobileOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white px-5 py-6 transition-transform lg:static lg:translate-x-0 dark:border-slate-800 dark:bg-slate-950`}>
    <div className="flex items-center gap-3 px-2"><div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-950"><Icon name="spark" /></div><div><p className="font-black tracking-tight text-slate-950 dark:text-white">SprintDesk</p><p className="text-[11px] text-slate-400">Sprint management</p></div></div>
    <nav className="mt-10 space-y-1">
      <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace</p>
      {links.map((link) => <NavLink key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-slate-950 text-white shadow-sm dark:bg-white dark:text-slate-950' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white'}`}><Icon name={link.icon} /><span>{link.label}</span></NavLink>)}
    </nav>
    <div className="mt-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60"><p className="text-xs font-bold text-slate-800 dark:text-slate-200">Frontend challenge</p><p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">React + TypeScript + Zustand + Query + DnD Kit</p></div>
  </aside>;

  return <div className="min-h-screen bg-[#f7f8fb] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
    <div className="flex min-h-screen">
      <Sidebar />
      {mobileOpen && <button className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />}
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200/80 bg-[#f7f8fb]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-950/90">
          <div className="flex items-center gap-3"><button className="rounded-xl p-2 hover:bg-slate-200/70 lg:hidden dark:hover:bg-slate-800" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Icon name="menu" /></button><div><p className="text-xs font-medium text-slate-400">Workspace</p><h1 className="text-lg font-bold tracking-tight">{title}</h1></div></div>
          <div className="flex items-center gap-2">
            <button onClick={toggle} className="grid h-10 w-10 place-items-center rounded-xl text-slate-500 hover:bg-white hover:text-slate-900 dark:hover:bg-slate-900" aria-label="Toggle theme"><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
            <div className="relative"><button onClick={() => setNotificationsOpen((v) => !v)} className="relative grid h-10 w-10 place-items-center rounded-xl text-slate-500 hover:bg-white hover:text-slate-900 dark:hover:bg-slate-900" aria-label="Notifications"><Icon name="bell" />{unread > 0 && <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">{unread > 9 ? '9+' : unread}</span>}</button>{notificationsOpen && <NotificationPanel onClose={() => setNotificationsOpen(false)} />}</div>
            <div className="relative ml-1"><button onClick={() => setProfileOpen((v) => !v)} className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-white dark:hover:bg-slate-900"><img src={user?.image || 'https://dummyjson.com/icon/emilys/64'} alt="" className="h-8 w-8 rounded-lg object-cover" /><span className="hidden text-left sm:block"><span className="block text-xs font-bold">{user?.firstName || 'User'}</span><span className="block text-[10px] text-slate-400">{user?.email || 'Member'}</span></span><Icon name="chevron" width={15} height={15} /></button>{profileOpen && <div className="absolute right-0 top-12 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft dark:border-slate-700 dark:bg-slate-900"><button onClick={async () => { simulateExpiry(); setProfileOpen(false); try { await getCurrentUser(); toast.show({ title: 'Session refreshed', message: 'The expired access token was refreshed silently.', type: 'success' }); } catch { toast.show({ title: 'Session refresh failed', message: 'Please sign in again.', type: 'error' }); } }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"><Icon name="refresh" width={16} height={16} /> Simulate token expiry</button><button onClick={() => logout()} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"><Icon name="logout" width={16} height={16} /> Sign out</button></div>}</div>
          </div>
        </header>
        <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8"><Outlet /></div>
      </main>
    </div>
  </div>;
}
