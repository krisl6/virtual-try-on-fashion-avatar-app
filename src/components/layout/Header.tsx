import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, User, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-card border-b border-border sticky top-0 z-40 backdrop-blur-lg bg-card/80">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="gradient-primary p-2 rounded-lg">
              <Sparkles className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold text-gradient">VirtualFit</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {isAuthenticated && (
              <>
                <Link to="/avatar-selection" className="text-foreground hover:text-primary transition-colors">
                  Try On
                </Link>
                <Link to="/profile" className="text-foreground hover:text-primary transition-colors">
                  My Outfits
                </Link>
              </>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to="/profile">
                  <Button variant="ghost" size="sm" icon={User}>
                    {user?.username}
                  </Button>
                </Link>
                <Button variant="outline" size="sm" icon={LogOut} onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/">
                <Button variant="primary" size="sm">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
