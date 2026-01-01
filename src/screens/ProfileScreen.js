import React from 'react';
import { View, Text } from 'react-native';
import { User, Settings, FileText, LogOut } from 'lucide-react-native';
import { styled } from 'nativewind';
import TacticalButton from '../components/ui/TacticalButton';

const StyledView = styled(View);
const StyledText = styled(Text);

const ProfileScreen = () => {
  return (
    <StyledView className="flex-1 items-center justify-center gap-6">
       <StyledView className="w-24 h-24 rounded-full bg-slate-900 border-2 border-slate-800 items-center justify-center relative">
          <User size={40} color="#64748b" />
          <StyledView className="absolute bottom-0 right-0 w-6 h-6 bg-blue-500 rounded-full border-4 border-slate-950" />
       </StyledView>
       
       <StyledView className="items-center">
          <StyledText className="text-white font-bold tracking-widest text-xl mb-1">TITAN-7</StyledText>
          <StyledText className="text-xs font-mono text-slate-500">LEVEL 4 CLEARANCE</StyledText>
       </StyledView>

       <StyledView className="w-full max-w-xs gap-3 mt-8">
          <TacticalButton variant="stealth" fullWidth icon={Settings}>Settings</TacticalButton>
          <TacticalButton variant="stealth" fullWidth icon={FileText}>Export Data</TacticalButton>
          <TacticalButton variant="stealth" fullWidth icon={LogOut}>Sign Out</TacticalButton>
       </StyledView>
    </StyledView>
  );
};

export default ProfileScreen;