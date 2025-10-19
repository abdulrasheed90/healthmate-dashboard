import { useState } from 'react';
import { FileText, Sparkles, Globe, ArrowLeft, Download, Share2 } from 'lucide-react';
import { Card } from './ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';

interface ReportViewerProps {
  report: any;
  onNavigate: (page: any) => void;
}

const aiSummaryEnglish = {
  overview: "Your blood test results show generally healthy parameters. Your hemoglobin levels are within the normal range at 14.2 g/dL, indicating good oxygen-carrying capacity. White blood cell count is normal, suggesting a healthy immune system.",
  keyFindings: [
    "Hemoglobin: 14.2 g/dL - Normal range (12-16 g/dL)",
    "White Blood Cells: 7,500/µL - Normal range (4,000-11,000/µL)",
    "Platelets: 250,000/µL - Normal range (150,000-400,000/µL)",
    "Blood Sugar (Fasting): 95 mg/dL - Normal range (70-100 mg/dL)",
  ],
  recommendations: [
    "Continue maintaining a balanced diet",
    "Regular exercise is recommended",
    "Schedule next checkup in 6 months",
    "Stay hydrated and maintain good sleep habits",
  ],
};

const aiSummaryUrdu = {
  overview: "Aapke blood test ke results ache hain. Hemoglobin ki level normal range mein hai yaani 14.2 g/dL, jo ke oxygen carry karne ki achi capacity dikhata hai. White blood cells bhi normal hain, matlab aapka immune system theek kaam kar raha hai.",
  keyFindings: [
    "Hemoglobin: 14.2 g/dL - Normal range (12-16 g/dL)",
    "White Blood Cells: 7,500/µL - Normal range (4,000-11,000/µL)",
    "Platelets: 250,000/µL - Normal range (150,000-400,000/µL)",
    "Blood Sugar (Fasting): 95 mg/dL - Normal range (70-100 mg/dL)",
  ],
  recommendations: [
    "Apni balanced diet ko continue rakhein",
    "Regular exercise karein",
    "6 mahine baad checkup karwaein",
    "Paani zyada piyein aur achi neend lein",
  ],
};

export function ReportViewer({ report, onNavigate }: ReportViewerProps) {
  const [language, setLanguage] = useState<'en' | 'ur'>('en');

  const currentSummary = language === 'en' ? aiSummaryEnglish : aiSummaryUrdu;

  return (
    <div className="max-w-6xl mx-auto space-y-6 relative z-10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#0A2463]/30 text-[#0A2463] hover:bg-[#0A2463]/5 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-[#1E293B] mb-1">AI Report Summary</h1>
            <p className="text-[#64748B] text-sm">AI ka asaan explanation</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-[#0A2463]/30 text-[#1E293B] rounded-lg hover:bg-[#0A2463]/5 transition-all">
            <Download className="w-4 h-4" />
            <span className="text-sm">Download</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-[#0A2463]/30 text-[#1E293B] rounded-lg hover:bg-[#0A2463]/5 transition-all">
            <Share2 className="w-4 h-4" />
            <span className="text-sm">Share</span>
          </button>
        </div>
      </div>

      {/* Report Info Card */}
      <Card className="bg-white border-[#0A2463]/20 p-6 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[#0A2463]/10 to-[#1E40AF]/10 rounded-2xl flex items-center justify-center">
            <FileText className="w-8 h-8 text-[#0A2463]" />
          </div>
          <div className="flex-1">
            <h2 className="text-[#1E293B] mb-1">Blood Test Report</h2>
            <div className="flex items-center gap-4 text-sm text-[#64748B]">
              <span>Blood Test</span>
              <span>•</span>
              <span>October 15, 2025</span>
              <span>•</span>
              <span className="px-2 py-1 bg-[#0A2463]/10 text-[#0A2463] rounded border border-[#0A2463]/20">
                Analyzed
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Language Toggle & AI Summary */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        {/* Gemini AI Badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0A2463] to-[#1E40AF] rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[#1E293B]">Powered by Gemini AI</p>
              <p className="text-[#64748B] text-sm">AI-generated analysis</p>
            </div>
          </div>

          {/* Language Toggle */}
          <div className="flex items-center gap-2 bg-[#F8FAFC] border border-[#0A2463]/20 rounded-lg p-1">
            <button
              onClick={() => setLanguage('en')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                language === 'en'
                  ? 'bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm">English</span>
            </button>
            <button
              onClick={() => setLanguage('ur')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                language === 'ur'
                  ? 'bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm">Roman Urdu</span>
            </button>
          </div>
        </div>

        {/* AI Summary Content */}
        <div className="space-y-6">
          {/* Overview */}
          <div className="p-6 bg-[#F8FAFC] border border-[#0A2463]/20 rounded-xl">
            <h3 className="text-[#0A2463] mb-3">
              {language === 'en' ? 'Overview' : 'Khulaasa'}
            </h3>
            <p className="text-[#1E293B] leading-relaxed">
              {currentSummary.overview}
            </p>
          </div>

          {/* Key Findings */}
          <div className="p-6 bg-[#F8FAFC] border border-[#0A2463]/20 rounded-xl">
            <h3 className="text-[#0A2463] mb-4">
              {language === 'en' ? 'Key Findings' : 'Ahmm Results'}
            </h3>
            <div className="space-y-3">
              {currentSummary.keyFindings.map((finding, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#0A2463] rounded-full mt-2"></div>
                  <p className="text-[#1E293B] flex-1">{finding}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="p-6 bg-gradient-to-br from-[#0A2463]/5 to-[#1E40AF]/5 border border-[#0A2463]/20 rounded-xl">
            <h3 className="text-[#0A2463] mb-4">
              {language === 'en' ? 'Recommendations' : 'Mashwaray'}
            </h3>
            <div className="space-y-3">
              {currentSummary.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#0A2463] text-white rounded-full flex items-center justify-center text-xs flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-[#1E293B] flex-1">{rec}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* AI Chatbox (Optional) */}
      <Card className="bg-white border-[#0A2463]/20 p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-5 h-5 text-[#0A2463]" />
          <h3 className="text-[#1E293B]">
            {language === 'en' ? 'Ask Gemini' : 'Gemini se poocho'}
          </h3>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            placeholder={
              language === 'en'
                ? 'Ask questions about your report...'
                : 'Apni report ke baare mein sawal poocho...'
            }
            className="flex-1 bg-[#F8FAFC] border border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] rounded-lg px-4 py-3 focus:border-[#0A2463] focus:ring-2 focus:ring-[#0A2463]/20 outline-none transition-all"
          />
          <button className="px-6 py-3 bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white rounded-lg hover:shadow-[0_0_20px_rgba(10,36,99,0.3)] transition-all">
            Ask
          </button>
        </div>
      </Card>

      {/* Disclaimer */}
      <div className="text-center text-[#64748B] text-xs">
        <p>
          {language === 'en'
            ? 'AI is for understanding only, not for medical advice.'
            : 'Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.'}
        </p>
      </div>
    </div>
  );
}
