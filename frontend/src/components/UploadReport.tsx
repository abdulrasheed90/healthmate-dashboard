import { useState } from 'react';
import { Upload, FileText, Sparkles, Calendar } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface UploadReportProps {
  onNavigate: (page: any) => void;
}

export function UploadReport({ onNavigate }: UploadReportProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleAnalyze = () => {
    if (!uploadedFile) return;
    
    setIsAnalyzing(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsAnalyzing(false);
            onNavigate('report');
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 relative z-10">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-[#1E293B] mb-2">Upload Medical Report</h1>
        <p className="text-[#64748B]">Apni report upload karo aur AI se samjho</p>
      </div>

      {/* Main Upload Card */}
      <Card className="bg-white border-[#0A2463]/20 p-8 shadow-lg">
        {/* Drag & Drop Zone */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
            isDragging
              ? 'border-[#0A2463] bg-[#0A2463]/5 shadow-[0_0_30px_rgba(10,36,99,0.2)]'
              : uploadedFile
              ? 'border-[#0A2463]/50 bg-[#0A2463]/5'
              : 'border-[#0A2463]/20 hover:border-[#0A2463]/40'
          }`}
        >
          <input
            type="file"
            id="file-upload"
            className="hidden"
            onChange={handleFileSelect}
            accept=".pdf,.jpg,.jpeg,.png"
          />

          {uploadedFile ? (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#0A2463] to-[#1E40AF] rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-[#0A2463]/30">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-[#1E293B] mb-1">{uploadedFile.name}</p>
                <p className="text-[#64748B] text-sm">
                  {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button
                onClick={() => setUploadedFile(null)}
                className="text-[#0A2463] hover:text-[#1E40AF] text-sm transition-colors"
              >
                Remove file
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 bg-[#0A2463]/10 rounded-2xl flex items-center justify-center mx-auto">
                <Upload className="w-8 h-8 text-[#0A2463]" />
              </div>
              <div>
                <p className="text-[#1E293B] mb-2">
                  Drag & drop your file here
                </p>
                <p className="text-[#64748B] text-sm mb-4">
                  File yahan drag karo ya click karke select karo
                </p>
                <label
                  htmlFor="file-upload"
                  className="inline-block px-6 py-2 bg-[#0A2463]/10 text-[#0A2463] rounded-lg border border-[#0A2463]/30 hover:bg-[#0A2463]/20 transition-all cursor-pointer"
                >
                  Choose File
                </label>
              </div>
              <p className="text-[#94A3B8] text-xs">
                Supported formats: PDF, JPG, PNG (Max 10MB)
              </p>
            </div>
          )}
        </div>

        {/* Report Details Form */}
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Date Picker */}
            <div className="space-y-2">
              <Label className="text-[#1E293B] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#0A2463]" />
                Report Date
              </Label>
              <Input
                type="date"
                defaultValue="2025-10-18"
                className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20"
              />
            </div>

            {/* Report Type */}
            <div className="space-y-2">
              <Label className="text-[#1E293B] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0A2463]" />
                Report Type
              </Label>
              <Select defaultValue="blood">
                <SelectTrigger className="bg-[#F8FAFC] border-[#0A2463]/20 text-[#1E293B] focus:border-[#0A2463] focus:ring-[#0A2463]/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-white border-[#0A2463]/20 text-[#1E293B]">
                  <SelectItem value="blood">Blood Test</SelectItem>
                  <SelectItem value="lipid">Lipid Profile</SelectItem>
                  <SelectItem value="hba1c">HbA1c Test</SelectItem>
                  <SelectItem value="thyroid">Thyroid Test</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label className="text-[#1E293B]">Notes (Optional)</Label>
            <textarea
              placeholder="Add any additional notes about this report..."
              rows={3}
              className="w-full bg-[#F8FAFC] border border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] rounded-lg px-4 py-3 focus:border-[#0A2463] focus:ring-2 focus:ring-[#0A2463]/20 outline-none transition-all resize-none"
            />
          </div>
        </div>

        {/* AI Analysis Tagline */}
        <div className="mt-8 p-4 bg-gradient-to-r from-[#0A2463]/5 to-[#1E40AF]/5 border border-[#0A2463]/20 rounded-xl">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#0A2463]" />
            <div>
              <p className="text-[#1E293B] text-sm">Let Gemini explain your report</p>
              <p className="text-[#64748B] text-xs">
                Gemini AI aapki report ko samjhaega simple language mein
              </p>
            </div>
          </div>
        </div>

        {/* Upload Progress */}
        {isAnalyzing && (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#1E293B]">Analyzing with Gemini AI...</span>
              <span className="text-[#0A2463]">{uploadProgress}%</span>
            </div>
            <div className="w-full h-2 bg-[#F8FAFC] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#0A2463] to-[#1E40AF] transition-all duration-300 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-[#64748B] text-xs text-center">
              AI aapki report analyze kar raha hai...
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex items-center gap-4">
          <button
            onClick={handleAnalyze}
            disabled={!uploadedFile || isAnalyzing}
            className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(10,36,99,0.4)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
          >
            <Sparkles className="w-5 h-5" />
            <span>{isAnalyzing ? 'Analyzing...' : 'Analyze with AI'}</span>
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            disabled={isAnalyzing}
            className="px-6 py-3 border border-[#0A2463]/30 text-[#1E293B] rounded-xl hover:bg-[#0A2463]/5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
        </div>
      </Card>

      {/* Disclaimer */}
      <div className="text-center text-[#64748B] text-xs">
        <p>AI is for understanding only, not for medical advice.</p>
        <p className="mt-1">Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.</p>
      </div>
    </div>
  );
}
