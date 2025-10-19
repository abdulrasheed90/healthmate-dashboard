import { useState } from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Activity } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;

  const handleAuth = async () => {
    try {
      if (!email || !password || (isRegister && !name)) {
        alert('Please fill all fields');
        return;
      }

      setLoading(true);

      const endpoint = isRegister ? '/auth/signup' : '/auth/login';
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      console.log('Response:', data);

      if (data.success) {
        // ✅ Fix: token is inside data.data.token
        if (data.data?.token) {
          localStorage.setItem('token', data.data.token);
        }

        alert(isRegister ? 'Signup successful!' : 'Login successful!');
        onLogin();
      } else {
        alert(data.message || 'Authentication failed');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Server connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-white to-[#E0F2FE] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-[#0A2463] rounded-full blur-[150px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#3B82F6] rounded-full blur-[150px]" />
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#0A2463] to-[#1E40AF] rounded-xl flex items-center justify-center shadow-lg shadow-[#0A2463]/30 animate-pulse">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-[#0A2463] font-bold text-lg">HealthMate</h1>
              <p className="text-[#1E40AF] text-sm">Sehat ka Smart Dost</p>
            </div>
          </div>
          <p className="text-[#64748B] text-sm max-w-xs mx-auto">
            Your AI-powered health assistant — Apni sehat ka digital dost
          </p>
        </div>

        {/* Form */}
        <div className="bg-white border-2 border-[#0A2463]/20 rounded-2xl p-8 shadow-2xl shadow-[#0A2463]/10">
          <h2 className="text-center text-[#1E293B] mb-2 font-semibold">
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="text-center text-[#64748B] text-sm mb-8">
            {isRegister ? 'Naya account banao' : 'Apne account mein login karo'}
          </p>

          <div className="space-y-5">
            {isRegister && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[#1E293B]">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] focus:border-[#0A2463] focus:ring-[#0A2463]/20 transition-all"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#1E293B]">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] focus:border-[#0A2463] focus:ring-[#0A2463]/20 transition-all"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#1E293B]">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] focus:border-[#0A2463] focus:ring-[#0A2463]/20 transition-all"
              />
            </div>

            <button
              onClick={handleAuth}
              disabled={loading}
              className={`w-full mt-6 py-3 px-6 rounded-xl text-white transition-all duration-300 ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#0A2463] to-[#1E40AF] hover:shadow-[0_0_30px_rgba(10,36,99,0.4)] hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Login'}
            </button>

            <div className="text-center mt-4">
              <button
                onClick={() => setIsRegister(!isRegister)}
                className="text-[#0A2463] hover:text-[#1E40AF] transition-colors text-sm"
              >
                {isRegister
                  ? 'Already have an account? Login'
                  : "Don't have an account? Register"}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-[#64748B] text-xs px-4">
          <p>AI is for understanding only, not for medical advice.</p>
          <p className="mt-1">Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.</p>
        </div>
      </div>
    </div>
  );
}
