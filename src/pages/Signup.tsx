import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutGrid, User, Mail, Lock, Building2, ArrowRight } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState<'individual' | 'organization'>('individual');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
  });

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock signup - redirect to dashboards
    console.log('Signing up:', { ...formData, accountType });
    navigate('/app/dashboards');
  };

  // Corporate signup: matching login design with account type toggle
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8F9FB] via-white to-[#F8F9FB] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo and Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1D4ED8] to-[#06B6D4] shadow-elevated mb-4">
            <LayoutGrid className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-[#1E1E2E] mb-2">Create Your Account</h1>
          <p className="text-[#64748B]">Start managing your reports and analytics today</p>
        </div>

        {/* Signup Card */}
        <Card className="shadow-elevated">
          {/* Account Type Toggle */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-[#1E1E2E] mb-3">
              Account Type
            </label>
            <div className="flex gap-2 p-1.5 bg-[#F8F9FB] rounded-xl border border-[#E5E9F0]">
              <button
                type="button"
                onClick={() => setAccountType('individual')}
                className={`flex-1 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  accountType === 'individual'
                    ? 'bg-white text-[#1D4ED8] shadow-sm border border-[#1D4ED8]/20'
                    : 'text-[#64748B] hover:text-[#1E1E2E] hover:bg-white/50'
                }`}
              >
                <User size={16} className="inline mr-2" />
                Individual
              </button>
              <button
                type="button"
                onClick={() => setAccountType('organization')}
                className={`flex-1 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  accountType === 'organization'
                    ? 'bg-white text-[#1D4ED8] shadow-sm border border-[#1D4ED8]/20'
                    : 'text-[#64748B] hover:text-[#1E1E2E] hover:bg-white/50'
                }`}
              >
                <Building2 size={16} className="inline mr-2" />
                Organization
              </button>
            </div>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Anderson"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              icon={<User size={18} />}
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="you@company.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              icon={<Mail size={18} />}
              required
            />

            {accountType === 'organization' && (
              <Input
                label="Company Name"
                type="text"
                placeholder="Acme Corporation"
                value={formData.companyName}
                onChange={(e) => handleChange('companyName', e.target.value)}
                icon={<Building2 size={18} />}
                required
              />
            )}

            <Input
              label="Password"
              type="password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              icon={<Lock size={18} />}
              helperText="Must be at least 8 characters with letters and numbers"
              required
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={(e) => handleChange('confirmPassword', e.target.value)}
              icon={<Lock size={18} />}
              required
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-6"
              icon={<ArrowRight size={18} />}
              iconPosition="right"
            >
              Create Account
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#E5E9F0] text-center">
            <p className="text-sm text-[#64748B]">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-[#1D4ED8] hover:text-[#1E40AF] font-semibold transition-colors"
              >
                Sign in instead
              </Link>
            </p>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-[#94A3B8] mt-8">
          By creating an account, you agree to our{' '}
          <a href="#" className="text-[#1D4ED8] hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-[#1D4ED8] hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
};
