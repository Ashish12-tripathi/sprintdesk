import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import { ProtectedRoute } from '../features/auth/ProtectedRoute';
import { AppLayout } from '../components/layout/AppLayout';
import { Login } from '../pages/Login';
import { Dashboard } from '../pages/Dashboard';

const Board = lazy(() => import('../pages/Board').then((m) => ({ default: m.Board })));
const Analytics = lazy(() => import('../pages/Analytics').then((m) => ({ default: m.Analytics })));

function Lazy({ children }: { children: ReactNode }) { return <Suspense fallback={<div className="grid min-h-[60vh] place-items-center"><div className="text-center"><div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-slate-950 dark:border-slate-700 dark:border-t-white"/><p className="mt-3 text-xs text-slate-400">Loading workspace…</p></div></div>}>{children}</Suspense>; }

const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { element: <ProtectedRoute />, children: [{ element: <AppLayout />, children: [
    { path: '/dashboard', element: <Dashboard /> },
    { path: '/board', element: <Lazy><Board /></Lazy> },
    { path: '/analytics', element: <Lazy><Analytics /></Lazy> },
  ] }] },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
]);

export function AppRouter() { return <RouterProvider router={router} />; }
