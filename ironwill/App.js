import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StatusBar } from "expo-status-bar";
import { View, Text } from "react-native";
import { Shield, Users, BookOpen, Menu } from "lucide-react-native";

import DashboardScreen from "./screens/DashboardScreen";
import SquadScreen from "./screens/SquadScreen";
import IntelScreen from "./screens/IntelScreen";
import ProfileScreen from "./screens/ProfileScreen";
import PanicOverlay from "./components/PanicOverlay";

const Tab = createBottomTabNavigator();

export default function App() {
  const [isPanicMode, setIsPanicMode] = useState(false);

  const TABS = [
    {
      id: "dashboard",
      name: "BASE",
      component: () => <DashboardScreen onTriggerPanic={() => setIsPanicMode(true)} />,
      icon: Shield,
    },
    { id: "squad", name: "SQUAD", component: SquadScreen, icon: Users },
    { id: "intel", name: "INTEL", component: IntelScreen, icon: BookOpen },
    { id: "profile", name: "ID", component: ProfileScreen, icon: Menu },
  ];

  return (
    <>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: "#020617",
              borderTopColor: "rgba(255, 255, 255, 0.1)",
              paddingBottom: 5,
              paddingTop: 5,
              height: 60,
            },
            tabBarActiveTintColor: "#3b82f6",
            tabBarInactiveTintColor: "#475569",
          }}
        >
          {TABS.map((tab) => (
            <Tab.Screen
              key={tab.id}
              name={tab.name}
              component={tab.component}
              options={{
                tabBarIcon: ({ color, size, focused }) => (
                  <View className="items-center">
                    <tab.icon
                      color={color}
                      size={22}
                      strokeWidth={focused ? 2.5 : 2}
                    />
                    {focused && (
                      <View className="w-1 h-1 bg-blue-500 rounded-full mt-1" />
                    )}
                  </View>
                ),
                tabBarLabel: ({ color, focused }) => (
                  <Text
                    style={{
                      color,
                      fontSize: 10,
                      fontWeight: focused ? "bold" : "normal",
                    }}
                  >
                    {tab.name}
                  </Text>
                ),
              }}
            />
          ))}
        </Tab.Navigator>
      </NavigationContainer>
      <PanicOverlay visible={isPanicMode} onComplete={() => setIsPanicMode(false)} />
      <StatusBar style="light" />
    </>
  );
}
