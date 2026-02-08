// app/layout.tsx
import { SafeAreaView } from "react-native-safe-area-context";
import { Slot } from "expo-router";

export default function RootLayout() {
  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: "#FAF7EE" }}>
      <Slot /> 
    </SafeAreaView>
  );
}