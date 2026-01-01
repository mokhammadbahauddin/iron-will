import React from "react";
import { Text, TouchableOpacity } from "react-native";

const TacticalButton = ({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  icon: Icon,
  className = "",
  fullWidth = false,
}) => {
  const baseStyle =
    "relative group overflow-hidden font-bold tracking-widest uppercase text-xs py-3 px-4 transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none rounded flex items-center justify-center gap-2";

  const variants = {
    primary:
      "bg-blue-600 border border-blue-400/30",
    danger:
      "bg-red-600 border border-red-400/30",
    success:
      "bg-emerald-600 border border-emerald-400/30",
    stealth:
      "bg-slate-800/50 border border-white/5",
    ghost: "bg-transparent border border-transparent",
  };

  const textVariants = {
    primary: "text-white",
    danger: "text-white",
    success: "text-white",
    stealth: "text-slate-300",
    ghost: "text-slate-400",
  }

  return (
    <TouchableOpacity
      onPress={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      {Icon && <Icon size={16} className={`${textVariants[variant]}`} />}
      <Text className={`${textVariants[variant]} text-xs font-bold tracking-widest uppercase`}>{children}</Text>
    </TouchableOpacity>
  );
};

export default TacticalButton;
