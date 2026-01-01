import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Database, Radio, ChevronRight, Loader2, Send } from 'lucide-react-native';
import { styled } from 'nativewind';
import GlassPanel from '../components/ui/GlassPanel';
import TacticalButton from '../components/ui/TacticalButton';
import TacticalCube from '../components/3d/TacticalCube';
import { INTEL_DATABASE } from '../data/constants';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledScrollView = styled(ScrollView);

const IntelScreen = () => {
  const [activeMode, setActiveMode] = useState('db'); 
  const [uplinkInput, setUplinkInput] = useState('');
  const [uplinkHistory, setUplinkHistory] = useState([
    { type: 'ai', text: 'Tactical Uplink established. Ready for SITREP.' }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollViewRef = useRef();

  const handleSendMessage = () => {
    if (!uplinkInput.trim()) return;
    
    const userMsg = { type: 'user', text: uplinkInput };
    setUplinkHistory(prev => [...prev, userMsg]);
    setUplinkInput('');
    setIsProcessing(true);

    setTimeout(() => {
      const responses = [
        "Assessment: High Stress. Recommendation: Execute Box Breathing immediately.",
        "Negative. You are stronger than the chemical impulse. Hold position.",
        "Logged. Suggest redirecting energy to physical exercise. Drop and give me 20.",
        "Acknowledged. Deployment of 'Cold Shock' protocol authorized."
      ];
      const aiMsg = { type: 'ai', text: responses[Math.floor(Math.random() * responses.length)] };
      setUplinkHistory(prev => [...prev, aiMsg]);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
    <StyledView className="flex-1 flex-col gap-4">
      {/* 3D Visualizer Small */}
      <StyledView className="h-32 w-full">
         <GlassPanel className="h-full items-center justify-center bg-slate-900/50">
            <TacticalCube status={activeMode === 'uplink' ? 'intel' : 'idle'} />
         </GlassPanel>
      </StyledView>

      {/* Mode Switcher */}
      <StyledView className="flex-row bg-slate-900/80 p-1 rounded-lg border border-white/10">
         <TacticalButton 
            variant={activeMode === 'db' ? 'stealth' : 'ghost'} 
            onClick={() => setActiveMode('db')} 
            className="flex-1"
            icon={Database}
         >
            Database
         </TacticalButton>
         <TacticalButton 
            variant={activeMode === 'uplink' ? 'primary' : 'ghost'} 
            onClick={() => setActiveMode('uplink')} 
            className="flex-1"
            icon={Radio}
         >
            Live Uplink
         </TacticalButton>
      </StyledView>

      {/* Content */}
      <StyledView className="flex-1 overflow-hidden relative">
         {activeMode === 'db' ? (
            <StyledScrollView className="flex-1 pb-24 space-y-4">
               {INTEL_DATABASE.map((cat) => (
                  <StyledView key={cat.category} className="space-y-2 mb-4">
                     <StyledView className="flex-row items-center gap-2 pl-1 mb-2">
                        {/* Simple Icon placeholder */}
                        <StyledText className={`text-[10px] font-bold tracking-widest uppercase ${cat.color}`}>{cat.category}</StyledText>
                     </StyledView>
                     {cat.items.map((item) => (
                        <GlassPanel key={item.id} className="p-4 border-l-2 border-l-slate-700 mb-2">
                           <StyledView className="flex-row justify-between items-start">
                              <StyledView className="flex-1 pr-2">
                                 <StyledText className="text-sm font-bold text-slate-200">{item.title}</StyledText>
                                 <StyledText className="text-[10px] text-slate-500 mt-1">{item.desc}</StyledText>
                              </StyledView>
                              <ChevronRight size={14} color="#475569" />
                           </StyledView>
                           <StyledView className="mt-3 flex-row gap-2 flex-wrap">
                              {item.tags.map(tag => (
                                 <StyledView key={tag} className="px-1.5 py-0.5 rounded bg-slate-950 border border-white/10">
                                    <StyledText className="text-[9px] text-slate-500 uppercase">#{tag}</StyledText>
                                 </StyledView>
                              ))}
                           </StyledView>
                        </GlassPanel>
                     ))}
                  </StyledView>
               ))}
            </StyledScrollView>
         ) : (
            <StyledView className="flex-1 flex-col pb-4">
               {/* Chat Window */}
               <GlassPanel className="flex-1 mb-4 p-4 bg-slate-950/50">
                   <StyledScrollView 
                        ref={scrollViewRef}
                        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                   >
                    {uplinkHistory.map((msg, i) => (
                        <StyledView key={i} className={`flex-row mb-3 ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <StyledView className={`max-w-[80%] p-3 rounded-lg border ${
                            msg.type === 'user' 
                                ? 'bg-blue-900/30 border-blue-500/30 rounded-br-none' 
                                : 'bg-slate-800/50 border-slate-600/30 rounded-bl-none'
                            }`}>
                            <StyledText className="block text-[9px] font-bold mb-1 opacity-50 uppercase text-slate-400">{msg.type === 'user' ? 'You' : 'Command AI'}</StyledText>
                            <StyledText className="text-xs font-mono text-slate-300">{msg.text}</StyledText>
                            </StyledView>
                        </StyledView>
                    ))}
                    {isProcessing && (
                        <StyledView className="flex-row justify-start">
                            <StyledView className="bg-slate-800/50 border border-slate-600/30 p-2 rounded-lg flex-row items-center gap-2">
                                <Loader2 size={12} color="#6366f1" />
                                <StyledText className="text-[10px] text-slate-400">Processing...</StyledText>
                            </StyledView>
                        </StyledView>
                    )}
                  </StyledScrollView>
               </GlassPanel>
               
               {/* Input */}
               <StyledView className="flex-row gap-2 h-12">
                  <StyledTextInput 
                     value={uplinkInput}
                     onChangeText={setUplinkInput}
                     className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 text-xs text-white font-mono"
                     placeholder="Report Status..."
                     placeholderTextColor="#475569"
                  />
                  <TacticalButton onClick={handleSendMessage} disabled={!uplinkInput || isProcessing} className="w-12 px-0 justify-center">
                     <Send size={16} color="white" />
                  </TacticalButton>
               </StyledView>
            </StyledView>
         )}
      </StyledView>
    </StyledView>
    </KeyboardAvoidingView>
  );
};

export default IntelScreen;