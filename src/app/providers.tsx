import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../lib/queryClient';
import { ThemeProvider } from './ThemeProvider';
import { SessionBootstrap } from '../features/auth/SessionBootstrap';
import { ToastViewport } from '../components/ui/Toast';
import { AppRouter } from './router';

export function AppProviders() {
  return <QueryClientProvider client={queryClient}><ThemeProvider><SessionBootstrap /><AppRouter /><ToastViewport /></ThemeProvider></QueryClientProvider>;
}
