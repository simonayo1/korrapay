// src/screens/WelcomeScreen.tsx
// import React, { useEffect, useRef, useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   SafeAreaView,
//   StatusBar,
//   Animated,
//   Dimensions,
//   ScrollView,
//   Image,
// } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";

// const colors = {
//   bg: {
//     primary: "#0D1117",
//     secondary: "#141A1F",
//   },
//   accent: {
//     primary: "#00FFC6",
//     secondary: "#00D6A3",
//     dim: "#1A3F34",
//   },
//   text: {
//     primary: "#FFFFFF",
//     secondary: "#9BA7A0",
//     muted: "#5C6B65",
//   },
//   input: {
//     background: "#1B2226",
//     border: "#283034",
//   },
// };
// const { width } = Dimensions.get("window");

// const slides = [
//   {
//     image: require('./assets/Mobilepayments-bro.png'),
//     title: "Instant Settlements",
//     description: "Send and receive digital payments in seconds, not days.",
//     gradient: ['#0D1117', '#101A17']
// ,
//   },
//   {
//     image: require('./assets/Plaincreditcard-bro.png'),
//     title: "Zero Border Fees",
//     description:
//       "Transfer money globally without hidden charges or conversion fees.",
//     gradient: ["#0B0E0F", "#11201A"],
//   },
//   {
//     image: require('./assets/paypana.png'),
//     title: "Bank-Grade Security",
//     description:
//       "Your assets protected by military-grade encryption and blockchain.",
//     gradient: ["#0B0E0F", "#1A1F22"],
//   },
// ];

// interface WelcomeScreenProps {
//   onGetStarted?: () => void;
//   onLogin?: () => void;
// }

// export default function WelcomeScreen({
//   onGetStarted = () => console.log("Get Started pressed"),
//   onLogin = () => console.log("Login pressed"),
// }: WelcomeScreenProps) {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const scrollX = useRef(new Animated.Value(0)).current;
//   const scrollViewRef = useRef<ScrollView>(null);

//   useEffect(() => {
//     Animated.timing(fadeAnim, {
//       toValue: 1,
//       duration: 1000,
//       useNativeDriver: true,
//     }).start();

//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => {
//         const next = (prev + 1) % slides.length;
//         scrollViewRef.current?.scrollTo({ x: next * width, animated: true });
//         return next;
//       });
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   const handleScroll = Animated.event(
//     [{ nativeEvent: { contentOffset: { x: scrollX } } }],
//     {
//       useNativeDriver: false,
//       listener: (event: any) => {
//         const index = Math.round(event.nativeEvent.contentOffset.x / width);
//         setCurrentIndex(index);
//       },
//     }
//   );

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="light-content" backgroundColor={colors.bg.primary} />
//       <View style={styles.container}>
//         {/* Dynamic Gradient Background */}
//         <LinearGradient
//           colors={slides[currentIndex].gradient as any}
//           style={StyleSheet.absoluteFillObject}
//         />

//         {/* Header */}
//         <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
//           {/* <LinearGradient
//             colors={[colors.accent.primary, colors.accent.secondary]}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 1 }}
//             style={styles.logoContainer}
//           >
//             <Text style={styles.logoText}>K</Text>
//           </LinearGradient> */}
//           <Text style={styles.brand}>
//             Korra<Text style={{ color: colors.accent.primary }}>p</Text>ay
//           </Text>
//           <Text style={styles.tagline}>Cash flow Without Borders</Text>
//         </Animated.View>

//         {/* Slides */}
//         <Animated.View style={[styles.slidesWrapper, { opacity: fadeAnim }]}>
//           <ScrollView
//             ref={scrollViewRef}
//             horizontal
//             pagingEnabled
//             showsHorizontalScrollIndicator={false}
//             onScroll={handleScroll}
//             scrollEventThrottle={16}
//             decelerationRate="fast"
//             snapToInterval={width}
//           >
//             {slides.map((slide, index) => {
//               const inputRange = [
//                 (index - 1) * width,
//                 index * width,
//                 (index + 1) * width,
//               ];

//               // Subtle parallax effect for image
//               const translateY = scrollX.interpolate({
//                 inputRange,
//                 outputRange: [30, 0, -30],
//                 extrapolate: "clamp",
//               });

//               return (
//                 <View key={index} style={[styles.slide, { width }]}>
//                   <Animated.Image
//                     source={slide.image as any}
//                     resizeMode="contain"
//                     style={[styles.image, { transform: [{ translateY }] }]}
//                   />
//                   <Text style={styles.slideTitle}>{slide.title}</Text>
//                   <Text style={styles.slideDescription}>
//                     {slide.description}
//                   </Text>
//                 </View>
//               );
//             })}
//           </ScrollView>

//           {/* Pagination Dots */}
//           <View style={styles.pagination}>
//             {slides.map((_, index) => {
//               const inputRange = [
//                 (index - 1) * width,
//                 index * width,
//                 (index + 1) * width,
//               ];

//               const scale = scrollX.interpolate({
//                 inputRange,
//                 outputRange: [0.8, 1.3, 0.8],
//                 extrapolate: "clamp",
//               });

//               const opacity = scrollX.interpolate({
//                 inputRange,
//                 outputRange: [0.3, 1, 0.3],
//                 extrapolate: "clamp",
//               });

//               return (
//                 <Animated.View
//                   key={index}
//                   style={[
//                     styles.dot,
//                     {
//                       transform: [{ scale }],
//                       opacity,
//                     },
//                   ]}
//                 />
//               );
//             })}
//           </View>
//         </Animated.View>

//         {/* Buttons */}
//         <Animated.View style={[styles.buttons, { opacity: fadeAnim }]}>
//           <TouchableOpacity style={styles.primaryButton} onPress={onGetStarted}>
//             <LinearGradient
//               colors={[colors.accent.primary, colors.accent.secondary]}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               style={styles.buttonGradient}
//             >
//               <Text style={styles.primaryText}>Create Wallet</Text>
//             </LinearGradient>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.secondaryButton} onPress={onLogin}>
//             <Text style={styles.secondaryText}>
//               Already have an account?{" "}
//               <Text style={styles.signInText}>Sign In</Text>
//             </Text>
//           </TouchableOpacity>
//         </Animated.View>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: colors.bg.primary,
//   },
//   container: {
//     flex: 1,
//   },
//   header: {
//     alignItems: "center",
//     marginTop: 50,
//   },
//   logoContainer: {
//     width: 85,
//     height: 85,
//     borderRadius: 42.5,
//     alignItems: "center",
//     justifyContent: "center",
//     shadowColor: colors.accent.primary,
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.6,
//     shadowRadius: 16,
//     marginBottom: 18,
//   },
//   logoText: {
//     fontSize: 42,
//     fontWeight: "900",
//     color: colors.bg.primary,
//   },
//   brand: {
//     fontSize: 30,
//     fontWeight: "800",
//     color: colors.text.primary,
//     letterSpacing: -0.5,
//     marginTop: -10
//   },
//   tagline: {
//     fontSize: 13,
//     color: colors.text.secondary,
//     marginTop: 4,
//     textTransform: "uppercase",
//     letterSpacing: 1,
//     fontStyle: "italic"
//   },
//   slidesWrapper: {
//     flex: 1,
//     justifyContent: "center",
//   },
//   slide: {
//     alignItems: "center",
//     justifyContent: "center",
//     paddingHorizontal: 30,
//   },
//   image: {
//     width: 300,
//     height: 300,
//     marginBottom: 30,
//   },
//   slideTitle: {
//     fontSize: 24,
//     fontWeight: "700",
//     color: colors.text.primary,
//     textAlign: "center",
//     marginBottom: 10,
//   },
//   slideDescription: {
//     fontSize: 15,
//     color: colors.text.secondary,
//     textAlign: "center",
//     lineHeight: 22,
//     paddingHorizontal: 24,
//   },
//   pagination: {
//     flexDirection: "row",
//     justifyContent: "center",
//     gap: 8,
//     marginBottom: 40,
//   },
//   dot: {
//     width: 10,
//     height: 10,
//     borderRadius: 5,
//     backgroundColor: colors.accent.primary,
//   },
//   buttons: {
//     paddingHorizontal: 30,
//     paddingBottom: 40,
//   },
//   primaryButton: {
//     borderRadius: 14,
//     overflow: "hidden",
//     marginBottom: 18,
//   },
//   buttonGradient: {
//     paddingVertical: 18,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   primaryText: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: colors.bg.primary,
//   },
//   secondaryButton: {
//     alignItems: "center",
//   },
//   secondaryText: {
//     color: colors.text.secondary,
//     fontSize: 14,
//   },
//   signInText: {
//     color: colors.accent.primary,
//     fontWeight: "600",
//   },
// });

// import React, { useRef, useEffect } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   TextInput,
//   Animated,
//   Dimensions,
//   SafeAreaView,
//   StatusBar,
//   Platform,
// } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import { Ionicons } from "@expo/vector-icons";
// import { colors } from "./constants/theme";

// const { width } = Dimensions.get("window");

// export default function OnboardingScreen() {
//   const fadeAnim = useRef(new Animated.Value(0)).current;
//   const slideUp = useRef(new Animated.Value(60)).current;

//   useEffect(() => {
//     Animated.parallel([
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 900,
//         useNativeDriver: true,
//       }),
//       Animated.spring(slideUp, {
//         toValue: 0,
//         useNativeDriver: true,
//         damping: 10,
//       }),
//     ]).start();
//   }, []);

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar
//         barStyle="light-content"
//         backgroundColor={colors.bg.primary}
//       />
//       <LinearGradient
//         colors={[colors.bg.primary, colors.bg.secondary]}
//         style={styles.container}
//       >
//         {/* Brand Header */}
//         <Animated.View
//           style={[
//             styles.header,
//             { opacity: fadeAnim, transform: [{ translateY: slideUp }] },
//           ]}
//         >
//           <Text style={styles.logo}>
//             Korra<Text style={styles.logoAccent}>p</Text>ay
//           </Text>
//           <Text style={styles.subtitle}>
//             Cash Flow Without Borders
//           </Text>
//         </Animated.View>

//         {/* Email Field */}
//         <Animated.View
//           style={[
//             styles.emailContainer,
//             { opacity: fadeAnim, transform: [{ translateY: slideUp }] },
//           ]}
//         >
//           <Text style={styles.prompt}>Get started with your email</Text>
//           <View style={styles.inputWrapper}>
//             <Ionicons name="mail-outline" size={20} color="#6A756F" />
//             <TextInput
//               placeholder="Enter your email"
//               placeholderTextColor="#6A756F"
//               style={styles.input}
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />
//           </View>

//           <TouchableOpacity style={styles.primaryButton}>
//             <LinearGradient
//               colors={[colors.accent.primary, colors.accent.secondary]}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 1 }}
//               style={styles.buttonGradient}
//             >
//               <Text style={styles.primaryText}>Continue with Email</Text>
//             </LinearGradient>
//           </TouchableOpacity>
//         </Animated.View>

//         {/* Divider */}
//         <View style={styles.dividerContainer}>
//           <View style={styles.divider} />
//           <Text style={styles.dividerText}>or</Text>
//           <View style={styles.divider} />
//         </View>

//         {/* Social Login */}
//         <Animated.View
//           style={[
//             styles.socialContainer,
//             { opacity: fadeAnim, transform: [{ translateY: slideUp }] },
//           ]}
//         >
//           <TouchableOpacity style={styles.socialButton}>
//             <Ionicons name="logo-google" size={22} color="#DB4437" />
//             <Text style={styles.socialText}>Continue with Google</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.socialButton}>
//             <Ionicons name="logo-facebook" size={22} color="#1877F2" />
//             <Text style={styles.socialText}>Continue with Facebook</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.socialButton}>
//             <Ionicons name="logo-twitter" size={22} color="#1DA1F2" />
//             <Text style={styles.socialText}>Continue with X</Text>
//           </TouchableOpacity>
//         </Animated.View>

//         {/* Footer */}
//         <Animated.View
//           style={[
//             styles.footer,
//             { opacity: fadeAnim, transform: [{ translateY: slideUp }] },
//           ]}
//         >
//           <Text style={styles.footerText}>
//             By continuing, you agree to our{" "}
//             <Text style={styles.link}>Terms</Text> &{" "}
//             <Text style={styles.link}>Privacy Policy</Text>.
//           </Text>
//         </Animated.View>
//       </LinearGradient>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: colors.bg.primary,
//   },
//   container: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//     paddingHorizontal: 30,
//   },
//   header: {
//     alignItems: "center",
//     marginBottom: 60,
//   },
//   logo: {
//     fontSize: 36,
//     fontWeight: "800",
//     color: colors.text.primary,
//     letterSpacing: -0.5,
//   },
//   logoAccent: {
//     color: colors.accent.primary,
//   },
//   subtitle: {
//     color: colors.text.secondary,
//     fontSize: 14,
//     marginTop: 6,
//   },
//   emailContainer: {
//     width: "100%",
//     alignItems: "center",
//   },
//   prompt: {
//     color: colors.text.secondary,
//     marginBottom: 10,
//     fontSize: 14,
//   },
//   inputWrapper: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: colors.input.background,
//     borderColor: colors.input.border,
//     borderWidth: 1,
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     height: 50,
//     width: "100%",
//     marginBottom: 18,
//   },
//   input: {
//     flex: 1,
//     color: colors.text.primary,
//     fontSize: 15,
//     marginLeft: 8,
//   },
//   primaryButton: {
//     borderRadius: 14,
//     overflow: "hidden",
//     width: "100%",
//   },
//   buttonGradient: {
//     paddingVertical: 15,
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   primaryText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: colors.bg.primary,
//   },
//   dividerContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     width: "100%",
//     marginVertical: 30,
//   },
//   divider: {
//     flex: 1,
//     height: 1,
//     backgroundColor: "#1F2422",
//   },
//   dividerText: {
//     color: colors.text.secondary,
//     marginHorizontal: 10,
//   },
//   socialContainer: {
//     width: "100%",
//     gap: 14,
//   },
//   socialButton: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     backgroundColor: colors.input.background,
//     borderRadius: 12,
//     height: 50,
//     gap: 10,
//   },
//   socialText: {
//     color: colors.text.primary,
//     fontSize: 15,
//     fontWeight: "500",
//   },
//   footer: {
//     position: "absolute",
//     bottom: Platform.OS === "ios" ? 20 : 10,
//     width: width - 60,
//   },
//   footerText: {
//     textAlign: "center",
//     color: colors.text.secondary,
//     fontSize: 12,
//   },
//   link: {
//     color: colors.accent.primary,
//   },
// });

import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { TabNavigator } from "./navigation/TabNavigator";
import { createStackNavigator } from "@react-navigation/stack";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const Stack = createStackNavigator();
  const [fontsLoaded] = useFonts({
    "Inter-Regular": require("./assets/fonts/Inter-Regular.ttf"),
    "Inter-Medium": require("./assets/fonts/Inter-Medium.ttf"),
    "Inter-SemiBold": require("./assets/fonts/Inter-SemiBold.ttf"),
    "Inter-Bold": require("./assets/fonts/Inter-Bold.ttf"),
    "Inter-ExtraBold": require("./assets/fonts/Inter-ExtraBold.ttf"),
    "Inter-Black": require("./assets/fonts/Inter-Black.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
  );
}
