import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Box } from "lucide-react-native";

const TacticalCrate = ({ status }) => {
  const rotation = useSharedValue(0);
  const translateY = useSharedValue(0);
  const shakeTranslateX = useSharedValue(0);
  const shakeTranslateY = useSharedValue(0);

  useEffect(() => {
    // Reset animations
    rotation.value = withTiming(0, { duration: 300 });
    translateY.value = withTiming(0, { duration: 300 });
    shakeTranslateX.value = withTiming(0, { duration: 100 });
    shakeTranslateY.value = withTiming(0, { duration: 100 });


    if (status === "idle") {
      translateY.value = withRepeat(
        withSequence(
          withTiming(-10, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: 2000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    } else if (status === "panic") {
      shakeTranslateX.value = withRepeat(
        withSequence(
          withTiming(5, { duration: 50 }),
          withTiming(-5, { duration: 50 }),
        ),
        -1,
        true
      );
      shakeTranslateY.value = withRepeat(
        withSequence(
          withTiming(5, { duration: 50 }),
          withTiming(-5, { duration: 50 }),
        ),
        -1,
        true
      );
    } else if (status === "intel") {
      rotation.value = withRepeat(
        withTiming(360, { duration: 4000, easing: Easing.linear }),
        -1,
        false
      );
    }
  }, [status]);

  const animatedStyle = useAnimatedStyle(() => {
    const rotate = rotation.value !== 0 ? [{ rotateY: `${rotation.value}deg` }] : [];
    return {
      transform: [
        { translateY: translateY.value },
        { translateX: shakeTranslateX.value },
        { translateY: shakeTranslateY.value },
        ...rotate,
      ],
    };
  });

  const coreColor = {
    idle: "bg-emerald-500/50",
    panic: "bg-red-500",
    intel: "bg-blue-400",
  };

  const powerLevelColor = {
    idle: "bg-emerald-500",
    panic: "bg-red-500",
    intel: "bg-blue-500",
  }

  return (
    <View className="w-full h-full flex items-center justify-center">
      <Animated.View style={[{ perspective: 1000 }, animatedStyle]}>
        <View className="w-40 h-40">
          {/* Main Face */}
          <LinearGradient
            colors={["#1e293b", "#0f172a"]}
            className="w-full h-full border-2 border-slate-700 items-center justify-center"
          >
            <View
              className={`w-10 h-10 rounded-full blur-md ${coreColor[status]} ${status === 'panic' ? 'animate-pulse' : ''}`}
            />
            <View className="absolute bottom-2 right-2">
              <Box size={16} className="text-slate-600" />
            </View>
          </LinearGradient>

          {/* Top Bevel */}
          <LinearGradient
            colors={["#334155", "#1e293b"]}
            className="absolute -top-2 left-0 w-full h-2"
            style={{ transform: [{ skewX: "-45deg" }] }}
          />

          {/* Right Bevel */}
          <LinearGradient
            colors={["#334155", "#1e293b"]}
            className="absolute top-0 -right-2 w-2 h-full"
            style={{ transform: [{ skewY: "-45deg" }] }}
          />

           {/* Power level */}
           <View className="absolute -left-4 top-1/2 flex-col items-center gap-1">
             <View className="w-8 h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-700">
               <View className={`h-full w-2/3 ${powerLevelColor[status]}`}></View>
             </View>
             <View className="text-[6px] text-slate-400"></View>
           </View>
        </View>
      </Animated.View>
    </View>
  );
};

export default TacticalCrate;
