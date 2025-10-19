import { useEffect, useState } from 'react';
import { Upload, FileText, Activity, TrendingUp, Calendar, Sparkles } from 'lucide-react';
import { Card } from './ui/card';

interface DashboardProps {
  onNavigate: (page: any) => void;
  onViewReport: (report: any) => void;
}

export function Dashboard({ onNavigate, onViewReport }: DashboardProps) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        const res = await fetch(`${API_URL}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data.success) {
          setUser(data.user);
        }
      } catch (err) {
        console.error('Profile fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-[#0A2463]">
        Loading your dashboard...
      </div>
    );
  }

  const recentReports = [
    { id: 1, name: 'Blood Test Report', date: '2025-10-15', type: 'Blood Test', status: 'Analyzed' },
    { id: 2, name: 'Lipid Profile', date: '2025-10-10', type: 'Blood Test', status: 'Analyzed' },
    { id: 3, name: 'Diabetes Checkup', date: '2025-10-05', type: 'HbA1c Test', status: 'Analyzed' },
  ];

  const vitalsData = [
    { label: 'Blood Pressure', value: '120/80', icon: Activity },
    { label: 'Blood Sugar', value: '95 mg/dL', icon: TrendingUp },
    { label: 'Weight', value: '72 kg', icon: Activity },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8 relative z-10 p-4 md:p-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#1E293B] mb-2">
            Welcome {user?.name ? user.name.split(' ')[0] : 'User'} 👋
          </h1>
          <p className="text-[#64748B]">Your personalized health dashboard</p>
        </div>

        <button
          onClick={() => onNavigate('upload')}
          className="flex items-center gap-2 bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(10,36,99,0.4)] hover:scale-[1.02] active:scale-[0.98] animate-pulse"
        >
          <Upload className="w-5 h-5" />
          <span>Upload Report</span>
        </button>
      </div>

      {/* Gemini Insights */}
      <Card className="bg-gradient-to-br from-[#0A2463]/5 to-[#1E40AF]/5 border-[#0A2463]/20 p-6 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#0A2463] to-[#1E40AF] rounded-xl flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-[#1E293B] mb-2">Gemini AI Insights</h3>
            <p className="text-[#64748B] text-sm">
              All your recent reports show normal patterns. Keep up your good health routine!
            </p>
          </div>
        </div>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white border-[#0A2463]/20 p-6 hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-[#0A2463]" />
            </div>
            <span className="text-[#0A2463] text-xs">Reports</span>
          </div>
          <p className="text-[#1E293B] mb-1">12 Reports</p>
          <p className="text-[#64748B] text-sm">3 new this month</p>
        </Card>

        <Card className="bg-white border-[#0A2463]/20 p-6 hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-[#0A2463]" />
            </div>
            <span className="text-[#0A2463] text-xs">Vitals</span>
          </div>
          <p className="text-[#1E293B] mb-1">28 Entries</p>
          <p className="text-[#64748B] text-sm">Updated today</p>
        </Card>

        <Card className="bg-white border-[#0A2463]/20 p-6 hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-[#0A2463]" />
            </div>
            <span className="text-[#0A2463] text-xs">Next Checkup</span>
          </div>
          <p className="text-[#1E293B] mb-1">Oct 25, 2025</p>
          <p className="text-[#64748B] text-sm">7 days left</p>
        </Card>
      </div>

      {/* Vitals Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-[#1E293B]">Current Vitals</h2>
            <p className="text-[#64748B] text-sm">Abhi ki vital signs</p>
          </div>
          <button
            onClick={() => onNavigate('vitals')}
            className="text-[#0A2463] hover:text-[#1E40AF] text-sm"
          >
            Add New →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {vitalsData.map((vital, index) => {
            const Icon = vital.icon;
            return (
              <Card key={index} className="bg-white border-[#0A2463]/20 p-5 hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#0A2463]/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#0A2463]" />
                  </div>
                  <p className="text-[#64748B]">{vital.label}</p>
                </div>
                <p className="text-[#1E293B]">{vital.value}</p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Recent Reports */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#1E293B]">Recent Reports</h2>
          <button
            onClick={() => onNavigate('timeline')}
            className="text-[#0A2463] hover:text-[#1E40AF] text-sm"
          >
            View All →
          </button>
        </div>

        <div className="space-y-3">
          {recentReports.map((report) => (
            <Card
              key={report.id}
              className="bg-white border-[#0A2463]/20 p-5 hover:shadow-md transition-all cursor-pointer"
              onClick={() => onViewReport(report)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-[#0A2463]" />
                  </div>
                  <div>
                    <p className="text-[#1E293B] mb-1">{report.name}</p>
                    <p className="text-[#64748B] text-sm">{report.date}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-[#0A2463]/10 text-[#0A2463] rounded-lg text-sm">
                  {report.status}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
