import React from 'react';
import { Dashboard } from './components/Dashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-12 print:bg-white print:pb-0">
      <Dashboard />
    </div>
  );
}