import React from 'react';
import Hero from '../components/Hero';
import NavigationGrid from '../components/NavigationGrid';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="bg-noise" />
      <Hero />
      <NavigationGrid />
    </div>
  );
}

