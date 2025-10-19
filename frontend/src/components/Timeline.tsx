import { FileText, Activity, Calendar } from 'lucide-react';
import { Card } from './ui/card';

interface TimelineProps {
  onNavigate: (page: any) => void;
  onViewReport: (report: any) => void;
}

const timelineData = [
  {
    id: 1,
    type: 'report',
    title: 'Blood Test Report',
    titleUrdu: 'Blood Test Report',
    date: '2025-10-15',
    category: 'Blood Test',
    status: 'Analyzed',
  },
  {
    id: 2,
    type: 'vitals',
    title: 'Manual Vitals Entry',
    titleUrdu: 'Vitals Entry',
    date: '2025-10-12',
    data: { bp: '120/80', sugar: '95', weight: '72' },
  },
  {
    id: 3,
    type: 'report',
    title: 'Lipid Profile',
    titleUrdu: 'Lipid Profile',
    date: '2025-10-10',
    category: 'Blood Test',
    status: 'Analyzed',
  },
  {
    id: 4,
    type: 'vitals',
    title: 'Manual Vitals Entry',
    titleUrdu: 'Vitals Entry',
    date: '2025-10-08',
    data: { bp: '118/78', sugar: '92', weight: '71.5' },
  },
  {
    id: 5,
    type: 'report',
    title: 'Diabetes Checkup',
    titleUrdu: 'Diabetes Checkup',
    date: '2025-10-05',
    category: 'HbA1c Test',
    status: 'Analyzed',
  },
  {
    id: 6,
    type: 'vitals',
    title: 'Manual Vitals Entry',
    titleUrdu: 'Vitals Entry',
    date: '2025-10-03',
    data: { bp: '122/82', sugar: '98', weight: '72' },
  },
];

export function Timeline({ onNavigate, onViewReport }: TimelineProps) {
  return (
    <div className="max-w-5xl mx-auto space-y-8 relative z-10">
      {/* Header */}
      <div>
        <h1 className="text-[#1E293B] mb-2">Health Timeline</h1>
        <p className="text-[#64748B]">Apni saari reports aur vitals ka timeline</p>
      </div>

      {/* Filter Options */}
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white rounded-lg text-sm">
          All
        </button>
        <button className="px-4 py-2 border border-[#0A2463]/30 text-[#1E293B] rounded-lg text-sm hover:bg-[#0A2463]/5 transition-all">
          Reports Only
        </button>
        <button className="px-4 py-2 border border-[#0A2463]/30 text-[#1E293B] rounded-lg text-sm hover:bg-[#0A2463]/5 transition-all">
          Vitals Only
        </button>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0A2463] via-[#1E40AF] to-[#3B82F6]/20"></div>

        {/* Timeline Items */}
        <div className="space-y-6">
          {timelineData.map((item, index) => (
            <div key={item.id} className="relative pl-20">
              {/* Timeline Dot */}
              <div className="absolute left-6 top-6 w-5 h-5 bg-gradient-to-br from-[#0A2463] to-[#1E40AF] rounded-full border-4 border-[#F8FAFC] shadow-lg shadow-[#0A2463]/30 z-10"></div>

              {/* Timeline Card */}
              <Card
                className={`bg-white border-[#0A2463]/20 p-6 hover:border-[#0A2463]/40 hover:shadow-lg hover:shadow-[#0A2463]/10 transition-all ${
                  item.type === 'report' ? 'cursor-pointer' : ''
                }`}
                onClick={() => item.type === 'report' && onViewReport(item)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4 flex-1">
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        item.type === 'report'
                          ? 'bg-gradient-to-br from-[#0A2463]/10 to-[#1E40AF]/10'
                          : 'bg-[#0A2463]/10'
                      }`}
                    >
                      {item.type === 'report' ? (
                        <FileText className="w-6 h-6 text-[#0A2463]" />
                      ) : (
                        <Activity className="w-6 h-6 text-[#0A2463]" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-[#1E293B] mb-1">{item.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-[#64748B] mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{item.date}</span>
                        </div>
                        {item.category && (
                          <>
                            <span>•</span>
                            <span>{item.category}</span>
                          </>
                        )}
                      </div>

                      {/* Report Status or Vitals Data */}
                      {item.type === 'report' && item.status && (
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 bg-[#0A2463]/10 text-[#0A2463] rounded-lg text-xs border border-[#0A2463]/20">
                            {item.status}
                          </span>
                        </div>
                      )}

                      {item.type === 'vitals' && item.data && (
                        <div className="flex items-center gap-6">
                          <div>
                            <p className="text-[#94A3B8] text-xs">BP</p>
                            <p className="text-[#1E293B] text-sm">{item.data.bp}</p>
                          </div>
                          <div>
                            <p className="text-[#94A3B8] text-xs">Sugar</p>
                            <p className="text-[#1E293B] text-sm">{item.data.sugar} mg/dL</p>
                          </div>
                          <div>
                            <p className="text-[#94A3B8] text-xs">Weight</p>
                            <p className="text-[#1E293B] text-sm">{item.data.weight} kg</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Arrow for Reports */}
                  {item.type === 'report' && (
                    <span className="text-[#0A2463] group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  )}
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* End of Timeline */}
        <div className="relative pl-20 pt-6">
          <div className="absolute left-6 top-0 w-5 h-5 bg-[#0A2463]/20 rounded-full border-4 border-[#F8FAFC]"></div>
          <p className="text-[#94A3B8] text-sm">Timeline start - Sep 2025</p>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-[#0A2463]/10">
        <Card className="bg-white border-[#0A2463]/20 p-5 text-center shadow-md">
          <p className="text-[#0A2463] mb-1">Total Reports</p>
          <p className="text-[#1E293B]">12</p>
        </Card>
        <Card className="bg-white border-[#0A2463]/20 p-5 text-center shadow-md">
          <p className="text-[#0A2463] mb-1">Vitals Entries</p>
          <p className="text-[#1E293B]">28</p>
        </Card>
        <Card className="bg-white border-[#0A2463]/20 p-5 text-center shadow-md">
          <p className="text-[#0A2463] mb-1">Timeline Duration</p>
          <p className="text-[#1E293B]">2 Months</p>
        </Card>
      </div>
    </div>
  );
}
