import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styled } from 'nativewind';
import * as Haptics from 'expo-haptics';

const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledText = styled(Text);
const StyledView = styled(View);

const TacticalButton = ({ 
  children, onClick, variant = 'primary', disabled = false, icon: Icon, className = '', fullWidth = false
}) => {
  
  const handlePress = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onClick && onClick();
  };

  const getVariantStyle = () => {
    switch(variant) {
        case 'danger': return "bg-red-600 border-red-400/30";
        case 'success': return "bg-emerald-600 border-emerald-400/30";
        case 'stealth': return "bg-slate-800/50 border-white/5";
        case 'ghost': return "bg-transparent border-transparent";
        default: return "bg-blue-600 border-blue-400/30"; // primary
    }
  };

  const getTextStyle = () => {
    switch(variant) {
        case 'stealth': return "text-slate-300";
        case 'ghost': return "text-slate-400";
        default: return "text-white";
    }
  };

  return (
    <StyledTouchableOpacity 
      onPress={handlePress} 
      disabled={disabled} 
      className={`
        relative overflow-hidden py-3 px-4 rounded flex-row items-center justify-center gap-2 border
        ${getVariantStyle()}
        ${fullWidth ? 'w-full' : ''} 
        ${disabled ? 'opacity-50' : ''}
        ${className}
      `}
    >
      {Icon && <Icon size={16} color={variant === 'stealth' || variant === 'ghost' ? '#94a3b8' : 'white'} />}
      <StyledText className={`font-bold tracking-widest uppercase text-xs ${getTextStyle()}`}>
        {children}
      </StyledText>
    </StyledTouchableOpacity>
  );
};

export default TacticalButton;