import { View, Text } from 'react-native';
import { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

export default function AppHome() {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);
  const rotate = useSharedValue(0);

  useEffect(() => {
    // Entrance animation
    opacity.value = withTiming(1, { duration: 600 });
    scale.value = withSpring(1, { damping: 10, stiffness: 100 });
    
    // Subtle rotation animation
    rotate.value = withRepeat(
      withSequence(
        withTiming(5, { duration: 1000 }),
        withTiming(-5, { duration: 1000 }),
        withTiming(0, { duration: 1000 })
      ),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { scale: scale.value },
      { rotate: `${rotate.value}deg` }
    ],
  }));

  return (
    <View className="flex-1 items-center justify-center" style={{ backgroundColor: '#FAF7EE' }}>
      <Animated.View style={animatedStyle}>
        <Text className="text-xl font-semibold" style={{ color: '#613E63' }}>
          🎉 You're logged in!
        </Text>
      </Animated.View>
    </View>
  );
}
