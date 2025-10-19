import { useState } from 'react';
import { User, Bell, Shield, Globe, Download, Trash2, Mail, Phone, Calendar, Save, LogOut } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback } from './ui/avatar';

interface SettingsProps {
  onNavigate: (page: any) => void;
}

export function Settings({ onNavigate }: SettingsProps) {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [reportReminders, setReportReminders] = useState(true);
  const [shareData, setShareData] = useState(false);
  const [language, setLanguage] = useState('en');

  return (
    <div className="max-w-5xl mx-auto space-y-8 relative z-10">
      {/* Header */}
      <div>
        <h1 className="text-[#1E293B] mb-2">Settings</h1>
        <p className="text-[#64748B]">Apni app ki settings manage karein</p>
      </div>

      {/* Profile Section */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
            <User className="w-5 h-5 text-[#0A2463]" />
          </div>
          <div>
            <h2 className="text-[#1E293B]">Profile Information</h2>
            <p className="text-[#64748B] text-sm">Apni personal details update karein</p>
          </div>
        </div>

        <div className="flex items-center gap-6 mb-8 pb-6 border-b border-[#0A2463]/10">
          <Avatar className="w-20 h-20 border-4 border-[#0A2463]/20">
            <AvatarFallback className="bg-gradient-to-br from-[#0A2463] to-[#1E40AF] text-white text-xl">
              AK
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-[#1E293B] mb-1">Ali Khan</p>
            <p className="text-[#64748B] text-sm mb-3">ali.khan@example.com</p>
            <button className="px-4 py-2 text-sm bg-[#0A2463]/10 text-[#0A2463] rounded-lg hover:bg-[#0A2463]/20 transition-all">
              Change Photo
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-[#1E293B]">Full Name</Label>
              <Input
                type="text"
                defaultValue="Ali Khan"
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[#1E293B] flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0A2463]" />
                Email
              </Label>
              <Input
                type="email"
                defaultValue="ali.khan@example.com"
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[#1E293B] flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0A2463]" />
                Phone Number
              </Label>
              <Input
                type="tel"
                defaultValue="+92 300 1234567"
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[#1E293B] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#0A2463]" />
                Date of Birth
              </Label>
              <Input
                type="date"
                defaultValue="1995-05-15"
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-[#1E293B]">Gender</Label>
              <Select defaultValue="male">
                <SelectTrigger className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#0A2463]/20 text-[#1E293B]">
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-[#1E293B]">Blood Group</Label>
              <Select defaultValue="a-positive">
                <SelectTrigger className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#0A2463]/20 text-[#1E293B]">
                  <SelectItem value="a-positive">A+</SelectItem>
                  <SelectItem value="a-negative">A-</SelectItem>
                  <SelectItem value="b-positive">B+</SelectItem>
                  <SelectItem value="b-negative">B-</SelectItem>
                  <SelectItem value="o-positive">O+</SelectItem>
                  <SelectItem value="o-negative">O-</SelectItem>
                  <SelectItem value="ab-positive">AB+</SelectItem>
                  <SelectItem value="ab-negative">AB-</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button className="px-6 py-2 border border-[#0A2463]/30 text-[#1E293B] rounded-lg hover:bg-[#0A2463]/5 transition-all">
              Cancel
            </button>
            <button className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white rounded-lg hover:shadow-[0_0_20px_rgba(10,36,99,0.3)] transition-all">
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
            <Bell className="w-5 h-5 text-[#0A2463]" />
          </div>
          <div>
            <h2 className="text-[#1E293B]">Notifications</h2>
            <p className="text-[#64748B] text-sm">Notification preferences manage karein</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between py-4 border-b border-[#0A2463]/10">
            <div className="flex-1">
              <p className="text-[#1E293B] mb-1">Email Notifications</p>
              <p className="text-[#64748B] text-sm">Email par notifications receive karein</p>
            </div>
            <Switch
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
              className="data-[state=checked]:bg-[#0A2463]"
            />
          </div>

          <div className="flex items-center justify-between py-4 border-b border-[#0A2463]/10">
            <div className="flex-1">
              <p className="text-[#1E293B] mb-1">Push Notifications</p>
              <p className="text-[#64748B] text-sm">Browser notifications enable karein</p>
            </div>
            <Switch
              checked={pushNotifications}
              onCheckedChange={setPushNotifications}
              className="data-[state=checked]:bg-[#0A2463]"
            />
          </div>

          <div className="flex items-center justify-between py-4 border-b border-[#0A2463]/10">
            <div className="flex-1">
              <p className="text-[#1E293B] mb-1">Report Reminders</p>
              <p className="text-[#64748B] text-sm">Health checkup ke reminders</p>
            </div>
            <Switch
              checked={reportReminders}
              onCheckedChange={setReportReminders}
              className="data-[state=checked]:bg-[#0A2463]"
            />
          </div>

          <div className="space-y-2 pt-2">
            <Label className="text-[#1E293B]">Reminder Frequency</Label>
            <Select defaultValue="weekly">
              <SelectTrigger className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#0A2463]/20 text-[#1E293B]">
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Privacy & Security */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#0A2463]" />
          </div>
          <div>
            <h2 className="text-[#1E293B]">Privacy & Security</h2>
            <p className="text-[#64748B] text-sm">Privacy settings control karein</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between py-4 border-b border-[#0A2463]/10">
            <div className="flex-1">
              <p className="text-[#1E293B] mb-1">Share Data for Research</p>
              <p className="text-[#64748B] text-sm">Anonymized data medical research ke liye share karein</p>
            </div>
            <Switch
              checked={shareData}
              onCheckedChange={setShareData}
              className="data-[state=checked]:bg-[#0A2463]"
            />
          </div>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg hover:bg-[#0A2463]/5 transition-all">
              <span className="text-[#1E293B]">Change Password</span>
              <span className="text-[#0A2463]">→</span>
            </button>

            <button className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg hover:bg-[#0A2463]/5 transition-all">
              <span className="text-[#1E293B]">Two-Factor Authentication</span>
              <span className="text-[#64748B] text-sm">Not enabled</span>
            </button>
          </div>
        </div>
      </Card>

      {/* Language & Region */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
            <Globe className="w-5 h-5 text-[#0A2463]" />
          </div>
          <div>
            <h2 className="text-[#1E293B]">Language & Region</h2>
            <p className="text-[#64748B] text-sm">Language aur region settings</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label className="text-[#1E293B]">App Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#0A2463]/20 text-[#1E293B]">
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ur">Roman Urdu</SelectItem>
                <SelectItem value="both">Both (Bilingual)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-[#1E293B]">Unit System</Label>
            <Select defaultValue="metric">
              <SelectTrigger className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#0A2463]/20 text-[#1E293B]">
                <SelectItem value="metric">Metric (kg, cm)</SelectItem>
                <SelectItem value="imperial">Imperial (lbs, inches)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-[#1E293B]">Time Zone</Label>
            <Select defaultValue="pkt">
              <SelectTrigger className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#0A2463]/20 text-[#1E293B]">
                <SelectItem value="pkt">Pakistan Time (PKT)</SelectItem>
                <SelectItem value="ist">India Time (IST)</SelectItem>
                <SelectItem value="gmt">GMT</SelectItem>
                <SelectItem value="est">Eastern Time (EST)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Data Management */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
            <Download className="w-5 h-5 text-[#0A2463]" />
          </div>
          <div>
            <h2 className="text-[#1E293B]">Data Management</h2>
            <p className="text-[#64748B] text-sm">Apna health data manage karein</p>
          </div>
        </div>

        <div className="space-y-4">
          <button className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg hover:bg-[#0A2463]/5 transition-all group">
            <div className="flex items-center gap-3">
              <Download className="w-5 h-5 text-[#0A2463]" />
              <div className="text-left">
                <p className="text-[#1E293B]">Export All Data</p>
                <p className="text-[#64748B] text-sm">Apni saari health data download karein</p>
              </div>
            </div>
            <span className="text-[#0A2463] group-hover:translate-x-1 transition-transform">→</span>
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-all group">
            <div className="flex items-center gap-3">
              <Trash2 className="w-5 h-5 text-red-600" />
              <div className="text-left">
                <p className="text-red-600">Delete All Data</p>
                <p className="text-red-500 text-sm">Saari health records permanently delete karein</p>
              </div>
            </div>
          </button>
        </div>
      </Card>

      {/* About & Support */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        <h2 className="text-[#1E293B] mb-6">About & Support</h2>

        <div className="space-y-4">
          <button className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg hover:bg-[#0A2463]/5 transition-all">
            <span className="text-[#1E293B]">Help Center</span>
            <span className="text-[#0A2463]">→</span>
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg hover:bg-[#0A2463]/5 transition-all">
            <span className="text-[#1E293B]">Terms & Conditions</span>
            <span className="text-[#0A2463]">→</span>
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-[#F8FAFC] rounded-lg hover:bg-[#0A2463]/5 transition-all">
            <span className="text-[#1E293B]">Privacy Policy</span>
            <span className="text-[#0A2463]">→</span>
          </button>

          <div className="p-4 bg-[#F8FAFC] rounded-lg">
            <p className="text-[#64748B] text-sm mb-1">Version</p>
            <p className="text-[#1E293B]">HealthMate v1.0.0</p>
          </div>
        </div>
      </Card>

      {/* Logout Button */}
      <Card className="bg-white border-[#0A2463]/20 p-6 shadow-lg">
        <button
          onClick={() => onNavigate('login')}
          className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </Card>

      {/* Disclaimer */}
      <div className="text-center text-[#64748B] text-xs pb-8">
        <p>AI is for understanding only, not for medical advice.</p>
        <p className="mt-1">Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.</p>
      </div>
    </div>
  );
}
