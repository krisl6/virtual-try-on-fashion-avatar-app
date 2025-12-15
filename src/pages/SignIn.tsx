import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Sparkles } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Toast } from '../components/ui/Toast';
import { SSOButtons } from '../components/auth/SSOButtons';

export const SignIn: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const { login, signup, loginWithSSO } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isSignUp) {
        await signup(username, email, password);
        setToast({ message: 'Account created successfully!', type: 'success' });
      } else {
        await login(email, password);
        setToast({ message: 'Welcome back!', type: 'success' });
      }
      setTimeout(() => navigate('/avatar-selection'), 1000);
    } catch (error) {
      setToast({ message: 'Authentication failed. Please try again.', type: 'error' });
    }
  };

  const handleSSOLogin = async (provider: 'google' | 'github' | 'apple') => {
    try {
      await loginWithSSO(provider);
      setToast({ message: `Signed in with ${provider}!`, type: 'success' });
      setTimeout(() => navigate('/avatar-selection'), 1000);
    } catch (error) {
      setToast({ message: `${provider} sign-in failed. Please try again.`, type: 'error' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex gradient-primary p-4 rounded-2xl mb-4 shadow-glow">
            <Sparkles className="text-white" size={40} />
          </div>
          <h1 className="text-4xl font-bold text-gradient mb-2">VirtualFit</h1>
          <p className="text-muted-foreground">Your personal virtual fashion experience</p>
        </div>

        <div className="glass-effect rounded-2xl p-8 shadow-xl animate-scale-in">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h2>

          <SSOButtons onSSOLogin={handleSSOLogin} />

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-card text-muted-foreground">Or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <Input
                label="Username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            )}
            
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button type="submit" variant="primary" size="lg" className="w-full mt-6">
              {isSignUp ? 'Sign Up' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary hover:underline text-sm"
            >
              {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
            </button>
          </div>

          {!isSignUp && (
            <div className="mt-4 text-center">
              <button className="text-muted-foreground hover:text-foreground text-sm">
                Forgot Password?
              </button>
            </div>
          )}
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};
