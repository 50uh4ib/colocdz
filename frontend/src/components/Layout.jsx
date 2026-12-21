import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { LogOut, Copy, Check } from 'lucide-react';

export default function Layout() {
  const { user, logout } = useAuthStore();
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    if (!user?.unique_code) return;
    navigator.clipboard.writeText(user.unique_code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-primary text-white shadow">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tight">
            Coloc<span className="text-accent">DZ</span>
          </Link>

          {user && (
            <div className="flex items-center gap-4">
              <button
                onClick={copyCode}
                title="Copy your unique code to join groups"
                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md text-xs font-mono transition"
              >
                <span>{user.unique_code || 'CDZ-XXXX'}</span>
                {copied ? <Check className="w-3.5 h-3.5 text-green-300" /> : <Copy className="w-3.5 h-3.5" />}
              </button>

              <span className="hidden sm:inline text-sm">{user.full_name}</span>

              <button
                onClick={logout}
                className="flex items-center gap-1 text-sm bg-accent hover:bg-accent-hover px-3 py-1.5 rounded-md transition"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}