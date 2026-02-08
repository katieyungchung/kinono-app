import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { useEffect } from "react";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  withSequence,
  withTiming,
  Easing,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function WelcomeScreen() {
  const router = useRouter();

  // Animated values for puzzle pieces
  const leftPuzzleX = useSharedValue(-200);
  const rightPuzzleX = useSharedValue(200);
  const puzzleOpacity = useSharedValue(0);
  const puzzleRotate = useSharedValue(-10);
  const puzzleScale = useSharedValue(1);

  // Animated values for text and button
  const textOpacity = useSharedValue(0);
  const textScale = useSharedValue(0.8);
  const buttonScale = useSharedValue(0.9);
  const buttonOpacity = useSharedValue(0);

  useEffect(() => {
    // Animate puzzle pieces coming together
    leftPuzzleX.value = withSpring(0, {
      damping: 15,
      stiffness: 100,
      mass: 1,
    });
    rightPuzzleX.value = withSpring(0, {
      damping: 15,
      stiffness: 100,
      mass: 1,
    });
    puzzleOpacity.value = withTiming(1, { duration: 400 });
    puzzleRotate.value = withSequence(
      withSpring(-5, { damping: 8 }),
      withSpring(0, { damping: 10 })
    );
    
    // Add a subtle breathing effect after pieces connect
    puzzleScale.value = withDelay(
      1200,
      withSequence(
        withTiming(1.02, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
      )
    );

    // Fade in text after puzzle animation
    textOpacity.value = withDelay(
      600,
      withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) })
    );
    textScale.value = withDelay(
      600,
      withSpring(1, { damping: 12, stiffness: 100 })
    );

    // Fade in button
    buttonOpacity.value = withDelay(
      1000,
      withTiming(1, { duration: 500, easing: Easing.out(Easing.cubic) })
    );
    buttonScale.value = withDelay(
      1000,
      withSpring(1, { damping: 10, stiffness: 100 })
    );
  }, []);

  const leftPuzzleStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: leftPuzzleX.value },
      { rotate: `${puzzleRotate.value}deg` },
      { scale: puzzleScale.value },
    ],
    opacity: puzzleOpacity.value,
  }));

  const rightPuzzleStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: rightPuzzleX.value },
      { rotate: `${-puzzleRotate.value}deg` },
      { scale: puzzleScale.value },
    ],
    opacity: puzzleOpacity.value,
  }));

  const textAnimatedStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ scale: textScale.value }],
  }));

  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
    transform: [{ scale: buttonScale.value }],
  }));

  const handlePressIn = () => {
    buttonScale.value = withSpring(0.95, { damping: 10, stiffness: 400 });
  };

  const handlePressOut = () => {
    buttonScale.value = withSpring(1, { damping: 10, stiffness: 400 });
  };

  const handlePress = () => {
    // Add a quick scale animation before navigation
    buttonScale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
    // Navigate after animation
    setTimeout(() => {
      router.push("/(tabs)");
    }, 200);
  };

  return (
    <View className="flex-1 justify-center items-center px-5" style={{ backgroundColor: "#FAF7EE" }}>
      {/* Puzzle Pieces Container */}
      <View className="items-center justify-center mb-8" style={{ height: 180 }}>
        <View className="flex-row items-center justify-center">
          {/* Left Puzzle Piece (Teal) */}
          <Animated.View
            style={[
              leftPuzzleStyle,
              {
                width: 156,
                height: 154,
                marginRight: -10,
                zIndex: 1,
              },
            ]}
          >
            <Image
              source={require("../../assets/images/puzzle-left.png")}
              style={{ width: "100%", height: "100%" }}
              contentFit="contain"
            />
          </Animated.View>

          {/* Right Puzzle Piece (Yellow) with Face */}
          <Animated.View
            style={[
              rightPuzzleStyle,
              {
                width: 163,
                height: 156,
                marginLeft: -10,
                zIndex: 2,
              },
            ]}
          >
            <Image
              source={require("../../assets/images/puzzle-right.png")}
              style={{ width: "100%", height: "100%" }}
              contentFit="contain"
            />
            {/* Face overlay */}
            <View
              style={{
                position: "absolute",
                top: 36,
                right: 40,
                width: 62,
                height: 40,
              }}
            >
              <Image
                source={require("../../assets/images/puzzle-face.png")}
                style={{ width: "100%", height: "100%" }}
                contentFit="contain"
              />
            </View>
          </Animated.View>
        </View>
      </View>

      {/* Brand Name */}
      <Animated.View style={textAnimatedStyle}>
        <Text
          className="text-center font-semibold mb-4"
          style={{
            color: "#613E63",
            fontSize: 48,
            letterSpacing: 1.55,
            fontFamily: "System",
          }}
        >
          kinono
        </Text>
      </Animated.View>

      {/* Welcome Text */}
      <Animated.View style={[textAnimatedStyle, { maxWidth: 364 }]}>
        <Text
          className="text-center mb-2"
          style={{
            color: "#613E63",
            fontSize: 22,
            fontFamily: "System",
          }}
        >
          Welcome! Turn 'let's hangout' into
        </Text>
        <Text
          className="text-center font-bold"
          style={{
            color: "#613E63",
            fontSize: 22,
            fontFamily: "System",
          }}
        >
          real connection
        </Text>
      </Animated.View>

      {/* Get Started Button */}
      <Animated.View style={[buttonAnimatedStyle, { marginTop: 60 }]}>
        <TouchableOpacity
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={handlePress}
          activeOpacity={0.9}
          style={{
            backgroundColor: "#613E63",
            paddingVertical: 18,
            paddingHorizontal: 80,
            borderRadius: 27,
            shadowColor: "#613E63",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 5,
          }}
        >
          <Text
            className="font-bold text-center"
            style={{
              color: "#FFFFFF",
              fontSize: 25,
              letterSpacing: 1.55,
            }}
          >
            Get Started
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}
