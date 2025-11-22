import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutGrid, Mail, Lock, ArrowRight } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - redirect to dashboards
    console.log('Logging in:', { email, password, rememberMe });
    navigate('/app/dashboards');
  };

  // Corporate login: centered card with logo, minimal form, professional background
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8F9FB] via-white to-[#F8F9FB] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1D4ED8] to-[#06B6D4] shadow-elevated mb-4">
            <LayoutGrid className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#1E1E2E] mb-2">Welcome to ReportHub</h1>
          <p className="text-[#64748B]">Sign in to access your reports and analytics</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-elevated">
          <form onSubmit={handleLogin} className="space-y-5">
            <Input
              label="Email Address"
              type="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail size={18} />}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock size={18} />}
              required
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-[#1D4ED8] border-[#E5E9F0] rounded focus:ring-2 focus:ring-[#1D4ED8] cursor-pointer transition-all"
                />
                <span className="text-sm text-[#1E1E2E] group-hover:text-[#1D4ED8] transition-colors">Remember me</span>
              </label>

              <Link
                to="/forgot-password"
                className="text-sm text-[#1D4ED8] hover:text-[#1E40AF] font-semibold transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-6"
              icon={<ArrowRight size={18} />}
              iconPosition="right"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#E5E9F0] text-center">
            <p className="text-sm text-[#64748B]">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-[#1D4ED8] hover:text-[#1E40AF] font-semibold transition-colors"
              >
                Create one now
              </Link>
            </p>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-[#94A3B8] mt-8">
          By signing in, you agree to our{' '}
          <a href="#" className="text-[#1D4ED8] hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-[#1D4ED8] hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
};
