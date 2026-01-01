import { View, Text, ScrollView } from "react-native";
import TacticalCrate from "../components/TacticalCrate";
import TacticalButton from "../components/TacticalButton";
import GlassPanel from "../components/GlassPanel";
import { useState } from "react";
import { Shield, Activity, Flame, AlertTriangle, CheckCircle } from "lucide-react-native";

const RANKS = [
  { id: 'recruit', name: 'Recruit', minXp: 0 },
  { id: 'soldier', name: 'Soldier', minXp: 100 },
  { id: 'operator', name: 'Operator', minXp: 500 },
];

export default function DashboardScreen({ onTriggerPanic }) {
  const [userStats, setUserStats] = useState({
    streak: 14,
    xp: 120,
    fortressHealth: 85,
  });

  const currentRank = RANKS.slice().reverse().find(r => userStats.xp >= r.minXp) || RANKS[0];
  const nextRank = RANKS.find(r => r.minXp > userStats.xp);
  const progress = nextRank
    ? ((userStats.xp - currentRank.minXp) / (nextRank.minXp - currentRank.minXp)) * 100
    : 100;

  return (
    <ScrollView className="flex-1 bg-slate-950 px-4 pt-8">
      <View className="space-y-6 pb-24">
        {/* Crate Display */}
        <View className="h-64 w-full">
          <TacticalCrate status={"idle"} />
        </View>

        {/* Stats Grid */}
        <View className="flex-row gap-4">
          {/* Streak Card */}
          <View className="flex-1">
             <GlassPanel className="items-center justify-center p-4">
                <Activity size={20} className="text-blue-400 mb-2"/>
                <Text className="text-4xl font-bold text-white">{userStats.streak}</Text>
                <Text className="text-xs text-slate-400 uppercase tracking-widest">Days</Text>
             </GlassPanel>
          </View>
          {/* Rank Card */}
          <View className="flex-1 space-y-4">
            <GlassPanel className="p-3 items-center">
              <Shield size={16} className="text-emerald-400 mb-1" />
              <Text className="text-lg font-bold text-white">{currentRank.name}</Text>
              <Text className="text-[9px] text-slate-500 uppercase tracking-wider">Rank</Text>
            </GlassPanel>
            <GlassPanel className="p-3 items-center">
              <Flame size={16} className="text-amber-400 mb-1" />
              <Text className="text-lg font-bold text-white">{userStats.xp}</Text>
              <Text className="text-[9px] text-slate-500 uppercase tracking-wider">Total XP</Text>
            </GlassPanel>
          </View>
        </View>

        {/* Progress Bar */}
        <GlassPanel className="p-4">
          <View className="flex-row justify-between mb-1">
            <Text className="text-xs text-slate-400 font-mono uppercase">Progress to {nextRank ? nextRank.name : 'Max'}</Text>
            <Text className="text-xs text-slate-400 font-mono">{Math.floor(progress)}%</Text>
          </View>
          <View className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
            <View
              className="h-full bg-blue-500"
              style={{ width: `${progress}%` }}
            />
          </View>
        </GlassPanel>


        {/* Engage Protocol Button */}
        <TacticalButton
          onClick={onTriggerPanic}
          variant="danger"
          className="h-24"
          fullWidth
        >
          <View className="w-12 h-12 rounded-full bg-red-800/50 flex items-center justify-center border border-red-400">
            <AlertTriangle className="text-white" size={24} />
          </View>
          <View className="text-left">
            <Text className="text-xl font-black text-white tracking-[0.15em] uppercase">Engage Protocol</Text>
            <Text className="text-[10px] text-red-200 font-mono tracking-widest uppercase">
              Immediate Intervention
            </Text>
          </View>
        </TacticalButton>
      </View>
    </ScrollView>
  );
}
