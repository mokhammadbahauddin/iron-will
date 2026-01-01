import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Activity, AlertTriangle, CheckCircle, Shield, Trophy, Zap, Crosshair, User } from 'lucide-react-native';
import { styled } from 'nativewind';
import GlassPanel from '../components/ui/GlassPanel';
import TacticalCube from '../components/3d/TacticalCube';
import { RANKS } from '../data/constants';
import { TouchableOpacity } from 'react-native';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledScrollView = styled(ScrollView);

const DashboardScreen = ({ userStats, onTriggerPanic }) => {
  const currentRank = RANKS.slice().reverse().find(r => userStats.xp >= r.minXp) || RANKS[0];
  const nextRank = RANKS.slice().reverse().find(r => r.minXp > userStats.xp);
  const progress = nextRank ? ((userStats.xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100 : 100;
  
  // Icon mapping
  const getIcon = (IconComponent, color) => <IconComponent size={20} color={color} />;
  const rankColorHex = currentRank.id === 'soldier' ? '#60a5fa' : currentRank.id === 'operator' ? '#34d399' : '#94a3b8';

  return (
    <StyledScrollView className="flex-1 space-y-6" contentContainerStyle={{paddingBottom: 40}}>
      
      {/* --- SECTION 1: THE BLACK BOX COMPANION --- */}
      <StyledView className="h-72 w-full relative mb-6">
        <GlassPanel className="h-full flex-col justify-between border-white/10">
          {/* Header */}
          <StyledView className="absolute top-4 left-4 z-20 flex-col gap-1">
            <StyledText className="text-[10px] text-blue-400 font-mono tracking-wider">/// ASSET_CONTAINMENT</StyledText>
            <StyledView className="flex-row items-center gap-2">
              <StyledView className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <StyledText className="text-xs text-white font-medium tracking-wide">SECURE</StyledText>
            </StyledView>
          </StyledView>
          
          {/* The Crate */}
          <StyledView className="flex-1 items-center justify-center bg-slate-900">
             <TacticalCube status={userStats.streak % 7 === 0 ? 'levelup' : 'idle'} />
          </StyledView>

          {/* Footer HUD */}
          <StyledView className="h-10 border-t border-white/5 bg-slate-950/50 flex-row items-center justify-between px-4">
             <StyledView className="flex-row gap-4">
                <StyledText className="text-[9px] text-slate-500 font-mono">HUMIDITY: 45%</StyledText>
                <StyledText className="text-[9px] text-slate-500 font-mono">TEMP: 32C</StyledText>
             </StyledView>
             <StyledText className="text-[9px] text-blue-500 font-mono">UPLINK_ACTIVE</StyledText>
          </StyledView>
        </GlassPanel>
      </StyledView>

      {/* --- SECTION 2: STATS & RANK --- */}
      <StyledView className="flex-row gap-4 mb-6">
        {/* Main Streak Card */}
        <StyledView className="flex-1">
            <GlassPanel className="p-4 h-40 justify-between">
            <StyledView className="flex-row justify-between items-start">
                <StyledText className="text-xs font-mono text-slate-500 uppercase tracking-widest">Streak</StyledText>
                <Activity size={16} color="#3b82f6" />
            </StyledView>
            <StyledView className="flex-row items-baseline gap-2 mt-2">
                <StyledText className="text-4xl font-black text-white">{userStats.streak}</StyledText>
                <StyledText className="text-xs text-slate-500 font-bold uppercase">Days</StyledText>
            </StyledView>
            {/* XP Progress */}
            <StyledView className="mt-2">
                <StyledView className="flex-row justify-between mb-1">
                    <StyledText className="text-[10px] text-slate-400 font-mono uppercase">XP: {userStats.xp}</StyledText>
                </StyledView>
                <StyledView className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <StyledView className="h-full bg-blue-500" style={{ width: `${progress}%` }} />
                </StyledView>
            </StyledView>
            </GlassPanel>
        </StyledView>

        {/* Rank Badge */}
        <StyledView className="flex-1">
            <GlassPanel className="p-4 h-40 justify-between">
            <StyledView>
                <StyledText className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1">Class</StyledText>
                <StyledView className="flex-row items-center gap-2">
                    {/* Simplified Icon */}
                    <Shield size={20} color={rankColorHex} />
                    <StyledText className={`text-lg font-bold ${currentRank.color}`}>{currentRank.name.toUpperCase()}</StyledText>
                </StyledView>
            </StyledView>
            <StyledView className="mt-2 flex-col gap-1">
                <StyledView className="px-2 py-1 bg-slate-800 rounded border border-white/5">
                    <StyledText className="text-[10px] text-slate-400 font-mono">ID: 884-TX</StyledText>
                </StyledView>
                <StyledView className="px-2 py-1 bg-slate-800 rounded border border-white/5">
                    <StyledText className="text-[10px] text-slate-400 font-mono">SQD: ALPHA</StyledText>
                </StyledView>
            </StyledView>
            </GlassPanel>
        </StyledView>
      </StyledView>

      {/* --- SECTION 3: PANIC BUTTON --- */}
      <StyledView className="w-full mb-6">
        <TouchableOpacity 
          onPress={onTriggerPanic}
          activeOpacity={0.9}
          className="group w-full relative h-20 bg-red-600 rounded-lg flex-row items-center justify-center gap-4 border border-red-400/50"
        >
          <StyledView className="w-10 h-10 rounded-full bg-red-800/50 items-center justify-center border border-red-400">
             <AlertTriangle color="white" size={20} />
          </StyledView>
          <StyledView>
            <StyledText className="text-xl font-black text-white tracking-widest uppercase mb-1">Engage Protocol</StyledText>
            <StyledText className="text-[9px] text-red-200 font-mono tracking-widest uppercase">Immediate Intervention</StyledText>
          </StyledView>
        </TouchableOpacity>
      </StyledView>

      {/* --- SECTION 4: DAILY DIRECTIVES --- */}
      <GlassPanel className="p-0 overflow-hidden mb-8">
        <StyledView className="px-6 py-4 border-b border-white/5 flex-row justify-between items-center bg-slate-900/50">
          <StyledView className="flex-row items-center gap-2">
            <CheckCircle size={16} color="#60a5fa" />
            <StyledText className="text-sm font-bold text-white uppercase tracking-wider">Directives</StyledText>
          </StyledView>
          <StyledText className="text-[10px] text-slate-500 font-mono">{new Date().toLocaleDateString()}</StyledText>
        </StyledView>
        <StyledView>
          {[
            { label: 'Morning Briefing', time: '0800', completed: true },
            { label: 'Cold Shower', time: '0830', completed: false },
            { label: 'Status Report', time: '1400', completed: false },
          ].map((task, idx) => (
            <StyledView key={idx} className="px-6 py-4 flex-row items-center justify-between border-t border-white/5">
              <StyledView className="flex-row items-center gap-4">
                <StyledView className={`w-5 h-5 rounded border items-center justify-center ${task.completed ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600'}`}>
                  {task.completed && <CheckCircle size={12} color="white" />}
                </StyledView>
                <StyledView>
                  <StyledText className={`text-sm font-medium ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{task.label}</StyledText>
                  <StyledText className="text-[10px] text-slate-600 font-mono">T-{task.time}</StyledText>
                </StyledView>
              </StyledView>
              <StyledView className={`px-2 py-1 rounded ${task.completed ? 'bg-emerald-900/20' : 'bg-slate-800'}`}>
                <StyledText className={`text-[10px] font-bold uppercase ${task.completed ? 'text-emerald-500' : 'text-slate-500'}`}>
                    {task.completed ? 'DONE' : 'WAIT'}
                </StyledText>
              </StyledView>
            </StyledView>
          ))}
        </StyledView>
      </GlassPanel>

    </StyledScrollView>
  );
};

export default DashboardScreen;