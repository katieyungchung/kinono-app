// app/index.tsx
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { View, Text } from "react-native";

export default function RootRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Delay a tick to ensure _layout has mounted
    const timeout = setTimeout(() => {
      router.replace("/onboarding/welcome");
    }, 0);

    return () => clearTimeout(timeout);
  }, []);

  // Optional: show a quick splash screen so the user doesn't see white
  return (
    <View className="flex-1 justify-center items-center" style={{ backgroundColor: "#FAF7EE" }}>
      <Text className="text-lg" style={{ color: "#613E63" }}>Loading...</Text>
    </View>
  );
}
