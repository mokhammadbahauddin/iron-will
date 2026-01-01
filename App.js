import React, { useState, useEffect } from 'react';
import { View, Text, SafeAreaView, StatusBar, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';
import { Shield, Users, BookOpen, Menu, Loader2 } from 'lucide-react-native';

import DashboardScreen from './src/screens/DashboardScreen';
import SquadScreen from './src/screens/SquadScreen';
import IntelScreen from './src/screens/IntelScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import PanicOverlay from './src/screens/PanicOverlay';

import { SYSTEM_CONFIG } from './src/data/constants';
import { initializeStripe } from './src/services/stripe';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledTouchableOpacity = styled(TouchableOpacity);

export default function App() {
  const [bootState, setBootState] = useState(0); 
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPanicMode, setIsPanicMode] = useState(false);
  const [userStats, setUserStats] = useState({ streak: 14, xp: 120, fortressHealth: 85 });

  useEffect(() => {
    // Initialize Stripe
    initializeStripe();

    // Boot Sequence
    const t1 = setTimeout(() => setBootState(1), 500);
    const t2 = setTimeout(() => setBootState(2), SYSTEM_CONFIG.bootTime);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handlePanicComplete = () => {
    setUserStats(p => ({ ...p, xp: p.xp + 50, fortressHealth: Math.min(100, p.fortressHealth + 10) }));
    setIsPanicMode(false);
  };

  // Boot Screen
  if (bootState < 2) {
    return (
      <StyledView className="flex-1 bg-slate-950 items-center justify-center">
        <StatusBar barStyle="light-content" />
        <Loader2 size={48} color="#3b82f6" />
        <StyledText className="text-blue-500 text-sm tracking-[0.3em] font-bold mt-4">SYSTEM_INIT</StyledText>
        <StyledView className="mt-4 w-48">
           <StyledText className="text-[10px] text-slate-600 mb-1">CORE_MODULES... <StyledText className="text-emerald-500">OK</StyledText></StyledText>
           <StyledText className="text-[10px] text-slate-600 mb-1">BIO_SENSORS... <StyledText className="text-emerald-500">OK</StyledText></StyledText>
           <StyledText className="text-[10px] text-slate-600 mb-1">ENCRYPTION... <StyledText className="text-emerald-500">256-BIT</StyledText></StyledText>
        </StyledView>
      </StyledView>
    );
  }

  return (
    <StyledSafeAreaView className="flex-1 bg-slate-950">
      <StatusBar barStyle="light-content" backgroundColor="#020617" />
      
      {/* Global Panic Overlay */}
      {isPanicMode && <PanicOverlay onComplete={handlePanicComplete} onExit={() => setIsPanicMode(false)} />}

      {/* Main Content Area */}
      <StyledView className="flex-1 px-4 pt-4">
        {activeTab === 'dashboard' && <DashboardScreen userStats={userStats} onTriggerPanic={() => setIsPanicMode(true)} />}
        {activeTab === 'squad' && <SquadScreen />}
        {activeTab === 'intel' && <IntelScreen />}
        {activeTab === 'profile' && <ProfileScreen />}
      </StyledView>

      {/* Bottom Navigation */}
      <StyledView className="h-20 bg-slate-950 border-t border-white/10 flex-row justify-around items-center pb-4">
         <NavButton 
            active={activeTab === 'dashboard'} 
            onPress={() => setActiveTab('dashboard')} 
            icon={Shield} 
            label="BASE" 
         />
         <NavButton 
            active={activeTab === 'squad'} 
            onPress={() => setActiveTab('squad')} 
            icon={Users} 
            label="SQUAD" 
         />
         <NavButton 
            active={activeTab === 'intel'} 
            onPress={() => setActiveTab('intel')} 
            icon={BookOpen} 
            label="INTEL" 
         />
         <NavButton 
            active={activeTab === 'profile'} 
            onPress={() => setActiveTab('profile')} 
            icon={Menu} 
            label="ID" 
         />
      </StyledView>
    </StyledSafeAreaView>
  );
}

const NavButton = ({ active, onPress, icon: Icon, label }) => (
  <StyledTouchableOpacity 
    onPress={onPress}
    className="items-center justify-center w-16"
  >
    <StyledView className={`p-2 rounded-xl mb-1 ${active ? 'bg-blue-500/10' : ''}`}>
       <Icon size={22} color={active ? '#60a5fa' : '#475569'} strokeWidth={active ? 2.5 : 2} />
    </StyledView>
    <StyledText className={`text-[9px] font-bold tracking-wider ${active ? 'text-blue-400' : 'text-slate-600'}`}>
      {label}
    </StyledText>
  </StyledTouchableOpacity>
);
