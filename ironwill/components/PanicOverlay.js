import React, { useState, useEffect } from "react";
import { View, Text, Modal } from "react-native";
import TacticalButton from "./TacticalButton";
import TacticalCrate from "./TacticalCrate";
import { Shield } from "lucide-react-native";

const PanicOverlay = ({ visible, onComplete }) => {
  const [phase, setPhase] = useState("briefing");
  const [reps, setReps] = useState(0);
  const targetReps = 10;

  useEffect(() => {
    if (visible) {
      setPhase("briefing");
      setReps(0);
      const timer = setTimeout(() => setPhase("action"), 3000);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const handleTap = () => {
    if (reps < targetReps) {
      setReps((r) => r + 1);
    }
    if (reps + 1 >= targetReps) {
      setTimeout(() => setPhase("debrief"), 500);
    }
  };

  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View className="flex-1 bg-slate-950/90 items-center justify-center p-6">
        <View className="absolute inset-0 bg-red-500/10 animate-pulse" />

        {/* Crate Display */}
        <View className="h-48 w-full mb-12">
           <TacticalCrate status={phase === 'debrief' ? 'idle' : 'panic'} />
        </View>

        {phase === "briefing" && (
          <View className="items-center space-y-4">
            <Text className="text-4xl font-black text-white tracking-widest text-center text-shadow-red">
              THREAT DETECTED
            </Text>
            <View className="px-4 py-2 bg-red-950/50 border border-red-500/30 rounded">
              <Text className="text-sm font-mono text-red-400">
                INITIATING KINETIC DEFENSE
              </Text>
            </View>
          </View>
        )}

        {phase === "action" && (
          <View className="items-center space-y-8 w-full">
            <View className="items-center">
              <Text className="text-8xl leading-none font-black text-white">
                {reps}
              </Text>
              <Text className="text-xl font-bold text-red-500">/ {targetReps}</Text>
              <Text className="text-sm font-bold text-red-400 tracking-[0.5em] uppercase mt-2 animate-pulse">
                PUSHUPS
              </Text>
            </View>
            <TacticalButton
              variant="danger"
              onClick={handleTap}
              fullWidth
              className="h-16"
            >
              LOG REP
            </TacticalButton>
          </View>
        )}

        {phase === "debrief" && (
          <View className="items-center space-y-6 w-full">
            <Shield size={64} className="text-emerald-500" />
            <Text className="text-3xl font-black text-white text-center uppercase">
              THREAT NEUTRALIZED
            </Text>
            <View className="flex-row gap-4 w-full">
               <View className="flex-1 p-4 bg-slate-900/80 rounded border border-emerald-500/30 items-center">
                  <Text className="text-[10px] text-slate-500">XP GAINED</Text>
                  <Text className="text-xl font-bold text-emerald-400">+50</Text>
               </View>
               <View className="flex-1 p-4 bg-slate-900/80 rounded border border-blue-500/30 items-center">
                  <Text className="text-[10px] text-slate-500">DOPAMINE</Text>
                  <Text className="text-xl font-bold text-blue-400">STABLE</Text>
               </View>
            </View>
            <TacticalButton
              variant="success"
              onClick={onComplete}
              fullWidth
              className="h-14"
            >
              RETURN TO BASE
            </TacticalButton>
          </View>
        )}
      </View>
    </Modal>
  );
};

export default PanicOverlay;
