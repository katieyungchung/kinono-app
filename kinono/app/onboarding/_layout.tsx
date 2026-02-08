// app/onboarding/layout.tsx
import { ReactNode } from "react";
import { View } from "react-native";

interface OnboardingLayoutProps {
  children: ReactNode;
}

export default function OnboardingLayout({ children }: OnboardingLayoutProps) {
  return (
    <View className="flex-1 bg-gray-50 p-5">
      {children}
    </View>
  );
}
