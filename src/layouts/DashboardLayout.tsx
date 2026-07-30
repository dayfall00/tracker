import React from 'react';
import { Outlet, NavLink, Navigate, useNavigate } from 'react-router';
import { LayoutDashboard, Map, CheckSquare, FileText, Folder, Target, Award, User, Settings, LogOut, Bell, Search, Clock } from 'lucide-react';
import { cn } from '../utils/cn';
import { useAuth } from '../contexts/AuthContext';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Map, label: 'Roadmaps', path: '/dashboard/roadmaps' },
  { icon: CheckSquare, label: 'Tasks', path: '/dashboard/tasks' },
  { icon: FileText, label: 'Notes', path: '/dashboard/notes' },
  { icon: Folder, label: 'Projects', path: '/dashboard/projects' },
  { icon: Target, label: 'Applications', path: '/dashboard/applications' },
  { icon: Award, label: 'Achievements', path: '/dashboard/achievements' },
];

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-card-border bg-card/50 backdrop-blur-sm flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-card-border">
          <div className="flex items-center gap-2 text-primary font-bold text-xl">
            <Target className="h-6 w-6" />
            <span>Tracker</span>
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">Menu</div>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-card-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden">
              {user.photoURL ? (
                <img src={user.photoURL} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                (user.displayName || user.email || 'U')[0].toUpperCase()
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.displayName || 'User'}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 justify-between">
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
              <Settings className="h-4 w-4" />
            </button>
            <button 
              onClick={handleLogout}
              className="p-2 text-red-500 hover:bg-red-500/10 rounded-md transition-colors flex items-center gap-2 text-xs font-medium w-full justify-center"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 flex items-center justify-between px-6 border-b border-card-border bg-background/80 backdrop-blur-sm z-10">
          <div className="flex items-center flex-1 max-w-md bg-muted rounded-md px-3 py-1.5 focus-within:ring-2 ring-primary transition-all">
            <Search className="h-4 w-4 text-muted-foreground mr-2" />
            <input 
              type="text" 
              placeholder="Search tasks, notes, projects (Cmd+K)" 
              className="bg-transparent border-none outline-none text-sm w-full placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="h-9 px-3 rounded-md bg-primary text-primary-foreground text-sm font-medium flex items-center gap-2 hover:bg-primary/90 transition-colors">
              <Clock className="h-4 w-4" />
              Start Timer
            </button>
            <button className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary border-2 border-background"></span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6 relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
