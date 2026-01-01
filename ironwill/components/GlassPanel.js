import React from "react";
import { View } from "react-native";
import { BlurView } from "expo-blur";

const GlassPanel = ({ children, className = "" }) => {
  return (
    <View
      className={`rounded-lg overflow-hidden border border-white/10 border-t-white/20 ${className}`}
    >
      <BlurView intensity={50} tint="dark" className="p-4">
        {children}
      </BlurView>
    </View>
  );
};

export default GlassPanel;
