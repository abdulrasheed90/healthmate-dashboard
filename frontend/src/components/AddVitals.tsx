import { Activity, Droplet, Weight, FileText, Calendar } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface AddVitalsProps {
  onNavigate: (page: any) => void;
}

const previousVitals = [
  { date: '2025-10-15', bp: '120/80', sugar: '95', weight: '72' },
  { date: '2025-10-10', bp: '118/78', sugar: '92', weight: '71.5' },
  { date: '2025-10-05', bp: '122/82', sugar: '98', weight: '72' },
  { date: '2025-09-30', bp: '119/79', sugar: '94', weight: '71' },
];

export function AddVitals({ onNavigate }: AddVitalsProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-8 relative z-10">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-[#1E293B] mb-2">Add Manual Vitals</h1>
        <p className="text-[#64748B]">Apne vital signs manually enter karein</p>
      </div>

      {/* Add Vitals Form */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        <h2 className="text-[#1E293B] mb-6">Enter Current Vitals</h2>

        <div className="space-y-6">
          {/* Date */}
          <div className="space-y-2">
            <Label className="text-[#1E293B] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#0A2463]" />
              Date
            </Label>
            <Input
              type="date"
              defaultValue="2025-10-18"
              className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
            />
          </div>

          {/* Vitals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Blood Pressure */}
            <div className="space-y-3">
              <Label className="text-[#1E293B] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#0A2463]" />
                Blood Pressure (BP)
              </Label>
              <div className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="120"
                  className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
                />
                <span className="text-[#64748B]">/</span>
                <Input
                  type="text"
                  placeholder="80"
                  className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
                />
              </div>
              <p className="text-[#94A3B8] text-xs">mmHg</p>
            </div>

            {/* Blood Sugar */}
            <div className="space-y-3">
              <Label className="text-[#1E293B] flex items-center gap-2">
                <Droplet className="w-4 h-4 text-[#0A2463]" />
                Blood Sugar
              </Label>
              <Input
                type="text"
                placeholder="95"
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
              />
              <p className="text-[#94A3B8] text-xs">mg/dL</p>
            </div>

            {/* Weight */}
            <div className="space-y-3">
              <Label className="text-[#1E293B] flex items-center gap-2">
                <Weight className="w-4 h-4 text-[#0A2463]" />
                Weight
              </Label>
              <Input
                type="text"
                placeholder="72"
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
              />
              <p className="text-[#94A3B8] text-xs">kg</p>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label className="text-[#1E293B] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0A2463]" />
              Notes (Optional)
            </Label>
            <textarea
              placeholder="Kuch khaas notes likhein..."
              rows={3}
              className="w-full bg-[#F8FAFC] border border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] rounded-lg px-4 py-3 focus:border-[#0A2463] focus:ring-2 focus:ring-[#0A2463]/20 outline-none transition-all resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex-1 bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(10,36,99,0.4)] hover:scale-[1.02] active:scale-[0.98]"
            >
              Save Vitals
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="px-6 py-3 border border-[#0A2463]/30 text-[#1E293B] rounded-xl hover:bg-[#0A2463]/5 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </Card>

      {/* Previous Vitals Timeline */}
      <div>
        <h2 className="text-[#1E293B] mb-4">Previous Vitals History</h2>
        <p className="text-[#64748B] text-sm mb-6">Pichle vitals ka record</p>

        <div className="space-y-3">
          {previousVitals.map((vital, index) => (
            <Card
              key={index}
              className="bg-white border-[#0A2463]/20 p-5 hover:border-[#0A2463]/40 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0A2463]/10 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-[#0A2463]" />
                  </div>
                  <div>
                    <p className="text-[#1E293B] mb-1">{vital.date}</p>
                    <p className="text-[#64748B] text-sm">
                      {new Date(vital.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <p className="text-[#64748B] text-xs mb-1">BP</p>
                    <p className="text-[#1E293B]">{vital.bp}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[#64748B] text-xs mb-1">Sugar</p>
                    <p className="text-[#1E293B]">{vital.sugar} mg/dL</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[#64748B] text-xs mb-1">Weight</p>
                    <p className="text-[#1E293B]">{vital.weight} kg</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
