import React, { Suspense, lazy } from 'react';

const Hero3DBackground = lazy(() =>
  import('./Hero3DBackground').catch((error) => {
    console.error('3D background could not be loaded:', error);
    return { default: () => null };
  }),
);

export default function LazyHero3DBackground() {
  return (
    <Suspense fallback={null}>
      <Hero3DBackground />
    </Suspense>
  );
}
