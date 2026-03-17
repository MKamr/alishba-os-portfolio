'use client';

import dynamic from 'next/dynamic';
import { useState, useCallback } from 'react';
import BootSequence from '@/components/BootSequence';

const Desktop = dynamic(() => import('@/components/Desktop'), { ssr: false });

export default function Home() {
  const [booted, setBooted] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  return (
    <main className="w-screen h-screen overflow-hidden" style={{ background: '#060B14' }}>
      {!booted && <BootSequence onComplete={handleBootComplete} />}
      {booted && <Desktop />}
    </main>
  );
}
