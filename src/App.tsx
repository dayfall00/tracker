import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';

import { AuthProvider } from './contexts/AuthContext';
import { AuthLayout } from './layouts/AuthLayout';
import { DashboardLayout } from './layouts/DashboardLayout';

import { Login } from './features/auth/Login';
import { Dashboard } from './features/dashboard/Dashboard';
import { TaskManager } from './features/tasks/TaskManager';
import { NotesManager } from './features/notes/NotesManager';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<div>Register</div>} />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="tasks" element={<TaskManager />} />
              <Route path="notes" element={<NotesManager />} />
              <Route path="roadmaps" element={<div>Roadmaps</div>} />
              <Route path="projects" element={<div>Projects</div>} />
              <Route path="applications" element={<div>Applications</div>} />
              <Route path="achievements" element={<div>Achievements</div>} />
            </Route>
            
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#171717',
            color: '#ededed',
            border: '1px solid #262626',
          }
        }}/>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
