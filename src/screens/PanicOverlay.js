import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { Shield, CheckCircle } from 'lucide-react-native';
import { styled } from 'nativewind';
import { Accelerometer } from 'expo-sensors';
import TacticalButton from '../components/ui/TacticalButton';
import TacticalCube from '../components/3d/TacticalCube';

const StyledView = styled(View);
const StyledText = styled(Text);

const PanicOverlay = ({ onComplete, onExit }) => {
  const [phase, setPhase] = useState('briefing');
  const [reps, setReps] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const targetReps = 10;

  useEffect(() => {
    if (phase === 'briefing') setTimeout(() => setPhase('action'), 3000);
  }, [phase]);

  // Accelerometer Logic for Pushups
  useEffect(() => {
    let subscription;
    if (phase === 'action' && isListening) {
      Accelerometer.setUpdateInterval(100);
      let lastY = 0;
      let direction = 'up'; // 'up' or 'down'

      subscription = Accelerometer.addListener(data => {
        const { y } = data;
        // Simple threshold detection for phone on floor (screen up) moving up/down
        // Adjust thresholds based on testing. This is a naive implementation.
        if (Math.abs(y - lastY) > 0.1) {
            // Movement detected
            if (y > lastY && direction === 'down') {
                direction = 'up';
            } else if (y < lastY && direction === 'up') {
                direction = 'down';
                // Count rep on down movement
                setReps(prev => {
                    const newReps = prev + 1;
                    if (newReps >= targetReps) {
                        setIsListening(false);
                        setTimeout(() => setPhase('debrief'), 500);
                    }
                    return newReps;
                });
            }
        }
        lastY = y;
      });
    }

    return () => subscription && subscription.remove();
  }, [phase, isListening]);

  const handleStartAction = () => {
      setIsListening(true);
  };

  const handleTap = () => {
    if (reps < targetReps) setReps(r => r + 1);
    if (reps + 1 >= targetReps) {
        setIsListening(false);
        setTimeout(() => setPhase('debrief'), 500);
    }
  };

  return (
    <StyledView className="absolute top-0 left-0 right-0 bottom-0 z-50 bg-slate-950 items-center justify-center p-6">
      {/* Background Borders */}
      <StyledView className="absolute inset-0 border-[20px] border-red-900/20 z-20 pointer-events-none" />
      
      {/* Centered Content */}
      <StyledView className="z-30 w-full max-w-md items-center">
         
         {/* THE CRATE IN PANIC MODE */}
         <StyledView className="mb-12 h-40 w-40">
            <TacticalCube status="panic" />
         </StyledView>

         {phase === 'briefing' && (
            <StyledView className="items-center space-y-4">
               <StyledText className="text-4xl font-black text-white tracking-widest text-center mb-4">THREAT{'\n'}DETECTED</StyledText>
               <StyledView className="bg-red-950/50 px-4 py-2 rounded border border-red-500/30">
                  <StyledText className="text-sm font-mono text-red-400">INITIATING KINETIC DEFENSE</StyledText>
               </StyledView>
            </StyledView>
         )}

         {phase === 'action' && (
            <StyledView className="w-full items-center space-y-8">
               <StyledView className="items-center">
                  <StyledText className="text-8xl font-black text-white">{reps}</StyledText>
                  <StyledText className="text-xl font-bold text-red-500">/ {targetReps}</StyledText>
                  <StyledText className="text-sm font-bold text-red-400 tracking-[0.5em] uppercase mt-2">PUSHUPS</StyledText>
               </StyledView>
               <StyledText className="text-xs text-slate-500 font-mono text-center">
                   PLACE DEVICE ON FLOOR UNDER CHEST.{'\n'}SENSORS ACTIVE.
               </StyledText>
               
               {!isListening ? (
                   <TacticalButton variant="danger" onClick={handleStartAction} fullWidth className="h-16 mt-4">
                       ACTIVATE SENSORS
                   </TacticalButton>
               ) : (
                   <TacticalButton variant="ghost" onClick={handleTap} fullWidth className="h-16 mt-4 border-red-500/30 text-red-400">
                       TAP TO SIMULATE REP
                   </TacticalButton>
               )}
            </StyledView>
         )}

         {phase === 'debrief' && (
            <StyledView className="w-full items-center space-y-6">
               <Shield size={64} color="#10b981" />
               <StyledText className="text-3xl font-black text-white uppercase text-center mt-4">THREAT{'\n'}NEUTRALIZED</StyledText>
               <StyledView className="flex-row gap-4 w-full mt-6">
                  <StyledView className="flex-1 bg-slate-900/80 p-4 rounded border border-emerald-500/30 items-center">
                     <StyledText className="text-[10px] text-slate-500 uppercase">XP GAINED</StyledText>
                     <StyledText className="text-xl font-bold text-emerald-400">+50</StyledText>
                  </StyledView>
                  <StyledView className="flex-1 bg-slate-900/80 p-4 rounded border border-blue-500/30 items-center">
                     <StyledText className="text-[10px] text-slate-500 uppercase">DOPAMINE</StyledText>
                     <StyledText className="text-xl font-bold text-blue-400">STABLE</StyledText>
                  </StyledView>
               </StyledView>
               <TacticalButton variant="success" onClick={onComplete} fullWidth className="h-14 mt-6">
                  RETURN TO BASE
               </TacticalButton>
            </StyledView>
         )}
      </StyledView>
    </StyledView>
  );
};

export default PanicOverlay;