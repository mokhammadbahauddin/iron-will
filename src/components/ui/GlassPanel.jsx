import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledTouchableOpacity = styled(TouchableOpacity);

const GlassPanel = ({ children, className = "", noBorder = false, onClick }) => {
  const Container = onClick ? StyledTouchableOpacity : StyledView;
  
  return (
    <Container
      onPress={onClick}
      className={`
        bg-slate-900/80 
        ${!noBorder ? 'border border-white/10 border-t-white/20' : ''} 
        rounded-lg overflow-hidden
        ${className}
      `}
      activeOpacity={onClick ? 0.8 : 1}
    >
      <StyledView className="p-0 relative z-10">
        {children}
      </StyledView>
    </Container>
  );
};

export default GlassPanel;