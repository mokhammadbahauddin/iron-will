import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { User } from 'lucide-react-native';
import { styled } from 'nativewind';
import GlassPanel from '../components/ui/GlassPanel';
import { SQUAD_DATA } from '../data/constants';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledScrollView = styled(ScrollView);

const SquadScreen = () => {
  return (
    <StyledScrollView className="flex-1 space-y-4" contentContainerStyle={{paddingBottom: 40}}>
       <GlassPanel className="p-4 border-l-4 border-l-emerald-500">
          <StyledView className="flex-row justify-between items-center mb-4">
             <StyledText className="font-bold text-white tracking-widest text-lg">ALPHA-9</StyledText>
             <StyledView className="bg-emerald-900/30 px-2 py-1 rounded border border-emerald-500/30">
                <StyledText className="text-[10px] text-emerald-400 font-bold">ONLINE</StyledText>
             </StyledView>
          </StyledView>
          <StyledText className="text-[10px] text-slate-400">SQUAD INTEGRITY: 85%</StyledText>
          <StyledView className="h-1 w-full bg-slate-800 mt-2 rounded overflow-hidden">
             <StyledView className="h-full w-[85%] bg-emerald-500" />
          </StyledView>
       </GlassPanel>

       <StyledView>
          {SQUAD_DATA.map(member => (
             <GlassPanel key={member.id} className="p-3 mb-2 flex-row items-center justify-between">
                <StyledView className="flex-row items-center gap-3">
                   <StyledView className={`w-8 h-8 rounded bg-slate-800 items-center justify-center border ${member.status === 'online' ? 'border-emerald-500/50' : 'border-slate-700'}`}>
                      <User size={14} color="#94a3b8" />
                   </StyledView>
                   <StyledView>
                      <StyledText className="text-xs font-bold text-white">{member.name}</StyledText>
                      <StyledText className="text-[9px] text-slate-500 uppercase">{member.rank} // {member.role}</StyledText>
                   </StyledView>
                </StyledView>
                <StyledView className="items-end">
                   <StyledText className="text-xs font-mono text-blue-400">{member.streak}d</StyledText>
                </StyledView>
             </GlassPanel>
          ))}
       </StyledView>
    </StyledScrollView>
  );
};

export default SquadScreen;