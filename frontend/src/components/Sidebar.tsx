import { LayoutDashboard, Upload, Activity, Clock, Settings, Sparkles } from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: any) => void;
}

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', labelUrdu: 'Dashboard' },
  { id: 'upload', icon: Upload, label: 'Uploads', labelUrdu: 'Upload' },
  { id: 'vitals', icon: Activity, label: 'Vitals', labelUrdu: 'Vitals' },
  { id: 'timeline', icon: Clock, label: 'Timeline', labelUrdu: 'Timeline' },
  { id: 'settings', icon: Settings, label: 'Settings', labelUrdu: 'Settings' },
];

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <div className="w-72 bg-white border-r border-[#0A2463]/10 p-6 relative z-10 shadow-lg">
      {/* Logo */}
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-10 h-10 bg-gradient-to-br from-[#0A2463] to-[#1E40AF] rounded-xl flex items-center justify-center shadow-lg shadow-[#0A2463]/30">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-[#0A2463]">HealthMate</h2>
          <p className="text-[#1E40AF] text-xs">Sehat ka Smart Dost</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive
                  ? 'bg-gradient-to-r from-[#0A2463]/10 to-[#1E40AF]/10 border border-[#0A2463]/30 shadow-lg shadow-[#0A2463]/5'
                  : 'hover:bg-[#0A2463]/5 border border-transparent'
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-all ${
                  isActive
                    ? 'text-[#0A2463]'
                    : 'text-[#64748B] group-hover:text-[#0A2463]'
                }`}
              />
              <span
                className={`transition-all ${
                  isActive
                    ? 'text-[#0A2463]'
                    : 'text-[#64748B] group-hover:text-[#1E293B]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* AI Badge */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-gradient-to-r from-[#0A2463]/5 to-[#1E40AF]/5 border border-[#0A2463]/20 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-[#0A2463]" />
            <span className="text-[#0A2463] text-sm">Powered by Gemini AI</span>
          </div>
          <p className="text-[#64748B] text-xs">
            AI se samjho apni health report
          </p>
        </div>
      </div>
    </div>
  );
}
