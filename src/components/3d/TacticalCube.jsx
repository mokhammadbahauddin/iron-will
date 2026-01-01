import React, { useEffect, useRef } from 'react';
import { View, Animated, Easing } from 'react-native';
import { Box } from 'lucide-react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const AnimatedView = Animated.createAnimatedComponent(View);

const TacticalCube = ({ status }) => {
  // Animation Values
  const floatAnim = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const isPanic = status === 'panic';
  const isIntel = status === 'intel';

  useEffect(() => {
    // Reset
    floatAnim.setValue(0);
    shakeAnim.setValue(0);
    rotateAnim.setValue(0);

    if (isPanic) {
        // Shake Animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
                Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
                Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
                Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true })
            ])
        ).start();
    } else if (isIntel) {
        // Spin Animation
        Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 2000,
                easing: Easing.linear,
                useNativeDriver: true
            })
        ).start();
    } else {
        // Idle Float
        Animated.loop(
            Animated.sequence([
                Animated.timing(floatAnim, { toValue: -10, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
                Animated.timing(floatAnim, { toValue: 0, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
            ])
        ).start();
    }
  }, [status]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg']
  });

  return (
    <StyledView className="w-full h-full items-center justify-center">
      <AnimatedView 
        style={{
            transform: [
                { translateY: floatAnim },
                { translateX: shakeAnim },
                { rotate: spin }
            ]
        }}
        className={`w-32 h-32 bg-slate-900 border-2 ${isPanic ? 'border-red-500' : isIntel ? 'border-blue-500' : 'border-slate-700'} items-center justify-center rounded-xl`}
      >
        {/* Core */}
        <StyledView className={`w-8 h-8 rounded-full ${isPanic ? 'bg-red-500' : isIntel ? 'bg-blue-400' : 'bg-emerald-500'} opacity-80`} />
        
        {/* Tactical Markers */}
        <StyledView className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/50" />
        <StyledView className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/50" />
        
        {isIntel && <Box size={16} color="#60a5fa" style={{position: 'absolute', bottom: 10}} />}
      </AnimatedView>
    </StyledView>
  );
};

export default TacticalCube;