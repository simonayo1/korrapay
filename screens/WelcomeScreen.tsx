import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Dimensions,
  ScrollView,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { NavigationProp } from "../types";

const { width } = Dimensions.get("window");

// Theme colors matching the airtime screen
const colors = {
  bg: {
    primary: "#F8FAFC",
    secondary: "#F1F5F9",
    card: "#FFFFFF",
  },
  accent: {
    primary: "#3B82F6",
    secondary: "#2563EB",
    light: "#EFF6FF",
  },
  text: {
    primary: "#0F172A",
    secondary: "#64748B",
    muted: "#94A3B8",
  },
};

const slides = [
  {
    image: require("../assets/PaymentInformation-bro.png"),
    title: "Instant Settlements",
    description: "Send and receive digital payments in seconds, not days.",
  },
  {
    image: require("../assets/Scantopay-rafiki.png"),
    title: "Zero Border Fees",
    description:
      "Transfer money globally without hidden charges or conversion fees.",
  },
  {
    image: require("../assets/Mobileencryption-amico.png"),
    title: "Bank-Grade Security",
    description:
      "Your assets protected by military-grade encryption and blockchain.",
  },
];

interface WelcomeScreenProps {
  onGetStarted?: () => void;
  onLogin?: () => void;
}

export default function WelcomeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView>(null);
  const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);

  const navigation = useNavigation<NavigationProp>();


  // Clear and restart auto-scroll timer
  const resetAutoScroll = () => {
    if (autoScrollTimer.current) {
      clearInterval(autoScrollTimer.current);
    }
    autoScrollTimer.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % slides.length;
        scrollViewRef.current?.scrollTo({ x: next * width, animated: true });
        return next;
      });
    }, 5000);
  };

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    resetAutoScroll();

    return () => {
      if (autoScrollTimer.current) {
        clearInterval(autoScrollTimer.current);
      }
    };
  }, []);

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    {
      useNativeDriver: false,
      listener: (event: any) => {
        const index = Math.round(event.nativeEvent.contentOffset.x / width);
        if (index !== currentIndex) {
          setCurrentIndex(index);
        }
      },
    }
  );

  const handleScrollBeginDrag = () => {
    if (autoScrollTimer.current) {
      clearInterval(autoScrollTimer.current);
    }
  };

  const handleScrollEndDrag = () => {
    resetAutoScroll();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bg.primary} />
      <View style={styles.container}>
        {/* Background */}
        <LinearGradient
          colors={[colors.bg.primary, colors.bg.secondary]}
          style={StyleSheet.absoluteFillObject}
        />

        {/* Decorative Background Circles */}
        <View style={styles.backgroundCircle1} />
        <View style={styles.backgroundCircle2} />

        {/* Header */}
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Text style={styles.brand}>
            Korra<Text style={styles.brandAccent}>p</Text>ay
          </Text>
          <Text style={styles.tagline}>Cash Flow Without Borders</Text>
        </Animated.View>

        {/* Slides */}
        <Animated.View style={[styles.slidesWrapper, { opacity: fadeAnim }]}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            onScrollBeginDrag={handleScrollBeginDrag}
            onScrollEndDrag={handleScrollEndDrag}
            scrollEventThrottle={16}
            decelerationRate="fast"
            snapToInterval={width}
          >
            {slides.map((slide, index) => {
              const inputRange = [
                (index - 1) * width,
                index * width,
                (index + 1) * width,
              ];

              const translateY = scrollX.interpolate({
                inputRange,
                outputRange: [30, 0, 30],
                extrapolate: "clamp",
              });

              const scale = scrollX.interpolate({
                inputRange,
                outputRange: [0.85, 1, 0.85],
                extrapolate: "clamp",
              });

              return (
                <View key={index} style={[styles.slide, { width }]}>
                  <Animated.View
                    style={[
                      styles.imageContainer,
                      {
                        transform: [{ translateY }, { scale }],
                      },
                    ]}
                  >
                    <Image
                      source={slide.image as any}
                      resizeMode="contain"
                      style={styles.image}
                    />
                  </Animated.View>
                  <View style={styles.textContainer}>
                    <Text style={styles.slideTitle}>{slide.title}</Text>
                    <Text style={styles.slideDescription}>
                      {slide.description}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          {/* Pagination Dots */}
          <View style={styles.pagination}>
            {slides.map((_, index) => {
              const inputRange = [
                (index - 1) * width,
                index * width,
                (index + 1) * width,
              ];

              const width_animated = scrollX.interpolate({
                inputRange,
                outputRange: [8, 24, 8],
                extrapolate: "clamp",
              });

              const opacity = scrollX.interpolate({
                inputRange,
                outputRange: [0.3, 1, 0.3],
                extrapolate: "clamp",
              });

              return (
                <Animated.View
                  key={index}
                  style={[
                    styles.dot,
                    {
                      width: width_animated,
                      opacity,
                    },
                  ]}
                />
              );
            })}
          </View>
        </Animated.View>

        {/* Buttons */}
        <Animated.View style={[styles.buttons, { opacity: fadeAnim }]}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => {navigation.push("createwallet")}}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[colors.accent.primary, colors.accent.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.primaryText}>Create Wallet</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => {navigation.navigate("login")}}
            activeOpacity={0.7}
          >
            <Text style={styles.secondaryText}>
              Already have an account?{" "}
              <Text style={styles.signInText}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  container: {
    flex: 1,
  },
  backgroundCircle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: colors.accent.light,
    opacity: 0.3,
    top: -100,
    right: -100,
  },
  backgroundCircle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: colors.accent.light,
    opacity: 0.2,
    bottom: 100,
    left: -50,
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
    zIndex: 1,
  },
  logoWrapper: {
    marginBottom: 16,
  },
  logoContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  logoText: {
    fontSize: 36,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  brand: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.text.primary,
    letterSpacing: -0.5,
  },
  brandAccent: {
    color: colors.accent.primary,
  },
  tagline: {
    fontSize: 12,
    color: colors.text.secondary,
    marginTop: 6,
    textTransform: "uppercase",
    letterSpacing: 1.5,
    fontWeight: "600",
  },
  slidesWrapper: {
    flex: 1,
    justifyContent: "center",
  },
  slide: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  imageContainer: {
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  image: {
    width: 280,
    height: 280,
  },
  textContainer: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  slideTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text.primary,
    textAlign: "center",
    marginBottom: 12,
    letterSpacing: -0.3,
  },
  slideDescription: {
    fontSize: 15,
    color: colors.text.secondary,
    textAlign: "center",
    lineHeight: 23,
    paddingHorizontal: 10,
    fontWeight: "500",
    marginBottom: 20
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginBottom: 40,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent.primary,
  },
  buttons: {
    paddingHorizontal: 30,
    paddingBottom: 40,
  },
  primaryButton: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 20,
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonGradient: {
    paddingVertical: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },
  secondaryButton: {
    alignItems: "center",
    paddingVertical: 12,
  },
  secondaryText: {
    color: colors.text.secondary,
    fontSize: 14,
    fontWeight: "500",
  },
  signInText: {
    color: colors.accent.primary,
    fontWeight: "700",
  },
});
