import React from 'react';
import { Outlet, Navigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export function AuthLayout() {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Placement Tracker</h1>
          <p className="text-muted-foreground mt-2">Your complete preparation journey in one place.</p>
        </div>
        <div className="glass-panel p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
