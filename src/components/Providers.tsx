'use client';

import { Provider as ReduxProvider } from 'react-redux';
import { store } from '@/lib/redux/store';
import { useState, useEffect } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return <ReduxProvider store={store}>{children}</ReduxProvider>;
}
