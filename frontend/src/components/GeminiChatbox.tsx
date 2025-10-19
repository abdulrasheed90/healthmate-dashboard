import { useState } from 'react';
import { Sparkles, X, Send, Minimize2 } from 'lucide-react';
import { Card } from './ui/card';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: number;
  type: 'user' | 'ai';
  text: string;
  textUrdu?: string;
}

export function GeminiChatbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState<'en' | 'ur'>('en');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      text: 'Hello! I\'m your AI health assistant. How can I help you understand your medical reports today?',
      textUrdu: 'Assalam-o-Alaikum! Main aapka AI health assistant hoon. Aaj main aapki medical reports samajhne mein kaise madad kar sakta hoon?'
    }
  ]);

  const sampleResponses = [
    {
      question: 'blood test',
      response: 'Your latest blood test shows healthy hemoglobin levels at 14.2 g/dL, which is within the normal range. Your white blood cell count is also normal, indicating a healthy immune system.',
      responseUrdu: 'Aapke latest blood test mein hemoglobin level 14.2 g/dL hai, jo normal range mein hai. Aapke white blood cells bhi normal hain, matlab aapka immune system theek kaam kar raha hai.'
    },
    {
      question: 'sugar',
      response: 'Your fasting blood sugar is 95 mg/dL, which is in the normal range (70-100 mg/dL). This indicates good glucose control. Continue maintaining a balanced diet and regular exercise.',
      responseUrdu: 'Aapka fasting blood sugar 95 mg/dL hai, jo normal range (70-100 mg/dL) mein hai. Yeh acha glucose control dikhata hai. Balanced diet aur regular exercise continue rakhein.'
    },
    {
      question: 'bp',
      response: 'Your blood pressure reading of 120/80 mmHg is considered optimal. This is the ideal blood pressure for most adults. Keep up with your healthy lifestyle!',
      responseUrdu: 'Aapka blood pressure 120/80 mmHg bilkul sahi hai. Yeh bohot ache adults ke liye ideal BP hai. Apni healthy lifestyle continue rakhein!'
    }
  ];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      text: inputText
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const lowerInput = inputText.toLowerCase();
      let response = sampleResponses[0]; // default

      if (lowerInput.includes('sugar') || lowerInput.includes('glucose')) {
        response = sampleResponses[1];
      } else if (lowerInput.includes('bp') || lowerInput.includes('pressure')) {
        response = sampleResponses[2];
      }

      const aiMessage: Message = {
        id: messages.length + 2,
        type: 'ai',
        text: response.response,
        textUrdu: response.responseUrdu
      };

      setMessages(prev => [...prev, aiMessage]);
    }, 1000);

    setInputText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-[#0A2463] to-[#1E40AF] rounded-full shadow-2xl shadow-[#0A2463]/40 flex items-center justify-center hover:shadow-[#0A2463]/60 hover:scale-110 transition-all duration-300 z-50 group"
          >
            <Sparkles className="w-7 h-7 text-white group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-6 right-6 z-50 ${
              isMinimized ? 'w-80' : 'w-96'
            } transition-all duration-300`}
          >
            <Card className="bg-white border-[#0A2463]/20 shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#0A2463] to-[#1E40AF] p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white">Gemini AI Assistant</h3>
                    <p className="text-white/80 text-xs">AI health companion</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <Minimize2 className="w-4 h-4 text-white" />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              {/* Chat Content */}
              {!isMinimized && (
                <>
                  {/* Language Toggle */}
                  <div className="p-3 bg-[#F8FAFC] border-b border-[#0A2463]/10 flex items-center justify-between">
                    <span className="text-[#64748B] text-xs">Language:</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setLanguage('en')}
                        className={`px-3 py-1 text-xs rounded-md transition-all ${
                          language === 'en'
                            ? 'bg-[#0A2463] text-white'
                            : 'bg-white text-[#64748B] hover:bg-[#0A2463]/10'
                        }`}
                      >
                        English
                      </button>
                      <button
                        onClick={() => setLanguage('ur')}
                        className={`px-3 py-1 text-xs rounded-md transition-all ${
                          language === 'ur'
                            ? 'bg-[#0A2463] text-white'
                            : 'bg-white text-[#64748B] hover:bg-[#0A2463]/10'
                        }`}
                      >
                        Roman Urdu
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="h-96 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.type === 'user' ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl p-3 ${
                            message.type === 'user'
                              ? 'bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white'
                              : 'bg-[#F8FAFC] border border-[#0A2463]/20 text-[#1E293B]'
                          }`}
                        >
                          {message.type === 'ai' && (
                            <div className="flex items-center gap-2 mb-2">
                              <Sparkles className="w-4 h-4 text-[#0A2463]" />
                              <span className="text-[#0A2463] text-xs">Gemini AI</span>
                            </div>
                          )}
                          <p className="text-sm leading-relaxed">
                            {language === 'ur' && message.textUrdu
                              ? message.textUrdu
                              : message.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Suggestions */}
                  <div className="px-4 pb-3 flex gap-2 flex-wrap">
                    <button
                      onClick={() => setInputText('Explain my blood test report')}
                      className="px-3 py-1 bg-[#0A2463]/10 text-[#0A2463] rounded-full text-xs hover:bg-[#0A2463]/20 transition-all"
                    >
                      Blood Test
                    </button>
                    <button
                      onClick={() => setInputText('What is my sugar level?')}
                      className="px-3 py-1 bg-[#0A2463]/10 text-[#0A2463] rounded-full text-xs hover:bg-[#0A2463]/20 transition-all"
                    >
                      Sugar Level
                    </button>
                    <button
                      onClick={() => setInputText('Check my BP status')}
                      className="px-3 py-1 bg-[#0A2463]/10 text-[#0A2463] rounded-full text-xs hover:bg-[#0A2463]/20 transition-all"
                    >
                      BP Status
                    </button>
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-[#0A2463]/10 bg-[#F8FAFC]">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={
                          language === 'en'
                            ? 'Ask about your health...'
                            : 'Apni sehat ke baare mein poocho...'
                        }
                        className="flex-1 bg-white border border-[#0A2463]/20 text-[#1E293B] placeholder:text-[#64748B] rounded-lg px-4 py-2 text-sm focus:border-[#0A2463] focus:ring-2 focus:ring-[#0A2463]/20 outline-none transition-all"
                      />
                      <button
                        onClick={handleSendMessage}
                        className="p-2 bg-gradient-to-r from-[#0A2463] to-[#1E40AF] text-white rounded-lg hover:shadow-lg hover:shadow-[#0A2463]/30 transition-all"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <div className="px-4 pb-3 text-center">
                    <p className="text-[#94A3B8] text-xs">
                      {language === 'en'
                        ? 'AI is for understanding only, not for medical advice.'
                        : 'Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.'}
                    </p>
                  </div>
                </>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
