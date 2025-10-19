import { Bell, User } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';

export function Header() {
  return (
    <header className="h-20 bg-white border-b border-[#0A2463]/10 px-8 flex items-center justify-between relative z-10 shadow-sm">
      {/* Blue gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#0A2463] to-transparent"></div>

      {/* Search or Title */}
      <div>
        <h3 className="text-[#1E293B]">Welcome back!</h3>
        <p className="text-[#64748B] text-sm">Apne health ka khayal rakhein</p>
      </div>

      {/* Right Side - Notifications & Profile */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-[#0A2463]/5 transition-all group">
          <Bell className="w-5 h-5 text-[#64748B] group-hover:text-[#0A2463] transition-colors" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#0A2463] rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-[#0A2463]/20">
          <div className="text-right">
            <p className="text-[#1E293B] text-sm">Ali Khan</p>
            <p className="text-[#64748B] text-xs">Patient</p>
          </div>
          <Avatar className="border-2 border-[#0A2463]/40">
            <AvatarFallback className="bg-gradient-to-br from-[#0A2463] to-[#1E40AF] text-white">
              AK
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
