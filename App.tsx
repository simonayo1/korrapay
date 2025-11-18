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
import MainStack from "./navigation/MainStack";
import ToastManager from 'toastify-react-native'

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
    <>
      <NavigationContainer>
        <MainStack />
      </NavigationContainer>
      <ToastManager />
    </>
  );
}
