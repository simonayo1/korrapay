import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Dimensions,
  TextInput,
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import * as ImagePicker from "expo-image-picker";
import {
  Ionicons,
  FontAwesome,
  MaterialCommunityIcons,
} from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const colors = {
  bg: {
    primary: "#F8FAFC",
    secondary: "#EEF2F7",
    card: "#FFFFFF",
  },
  accent: {
    primary: "#3B82F6",
    secondary: "#2563EB",
    light: "#E0F2FE",
  },
  text: {
    primary: "#0F172A",
    secondary: "#64748B",
    muted: "#94A3B8",
  },
  success: "#10B981",
  error: "#EF4444",
};

interface CreateWalletScreenProps {
  onComplete?: (data: any) => void;
}

export default function CreateWalletScreen({
  onComplete,
}: CreateWalletScreenProps) {
  const [step, setStep] = useState(1);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [passcode, setPasscode] = useState(["", "", "", "", "", ""]);
  const [confirmPasscode, setConfirmPasscode] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [isConfirming, setIsConfirming] = useState(false);
  const [email, setEmail] = useState("");

  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const passcodeRefs = useRef<TextInput[]>([]);
  const confirmPasscodeRefs = useRef<TextInput[]>([]);

  const authMethods = [
    {
      id: "google",
      name: "Google",
      icon: <FontAwesome name="google" size={22} color="#EA4335" />,
      gradient: ["#fff", "#fff"],
    },
    {
      id: "facebook",
      name: "Facebook",
      icon: <FontAwesome name="facebook" size={22} color="#1877F2" />,
      gradient: ["#fff", "#fff"],
    },
    {
      id: "x",
      name: "X",
      icon: <FontAwesome name="twitter" size={22} color="#000" />,
      gradient: ["#fff", "#fff"],
    },
  ];

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [step]);

  const animateTransition = (cb: () => void) => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start(() => {
      cb();
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    });
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) setProfileImage(result.assets[0].uri);
  };

  const onNext = () => {
    if (step === 4 && !isConfirming) {
      // Confirm passcode step
      if (passcode.join("").length < 6) return; // Require 6 digits
      setIsConfirming(true);
      return;
    }
    if (step === 4 && isConfirming) {
      if (confirmPasscode.join("").length < 6) return; // Require 6 digits
      // Validate passcode match
      if (passcode.join("") !== confirmPasscode.join("")) {
        alert("Passcodes do not match. Please try again.");
        setConfirmPasscode(["", "", "", "", "", ""]);
        confirmPasscodeRefs.current[0]?.focus();
        return;
      }
      onComplete?.({
        email,
        username,
        passcode: passcode.join(""),
        profileImage,
      });
      return;
    }
    animateTransition(() => setStep(step + 1));
  };

  const onBack = () => {
    if (step === 1) return;
    if (step === 4 && isConfirming) {
      setIsConfirming(false);
      setConfirmPasscode(["", "", "", "", "", ""]);
      return;
    }
    animateTransition(() => setStep(step - 1));
  };

  const renderProgressDots = () => (
    <View style={styles.progressDots}>
      {[1, 2, 3, 4].map((i) => (
        <View key={i} style={[styles.dot, i === step && styles.activeDot]} />
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bg.primary} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <LinearGradient
          colors={[colors.bg.primary, colors.bg.secondary]}
          style={StyleSheet.absoluteFillObject}
        />
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Step {step} of 4</Text>
            {renderProgressDots()}
          </View>
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            {step === 1 && (
              <View style={styles.card}>
                <Ionicons
                  name="mail-outline"
                  size={64}
                  color={colors.accent.primary}
                  style={styles.cardIcon}
                />
                <Text style={styles.title}>Get Started with Email</Text>
                <Text style={styles.subtitle}>
                  Enter your email to create your wallet.
                </Text>
                <TextInput
                  style={styles.input}
                  placeholder="Email address"
                  placeholderTextColor={colors.text.muted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  value={email}
                  onChangeText={setEmail}
                  onSubmitEditing={Keyboard.dismiss}
                  textContentType="emailAddress"
                />
                <TouchableOpacity
                  style={[
                    styles.primaryButton,
                    !email.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) &&
                      styles.disabledButton,
                  ]}
                  disabled={!email.trim().match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)}
                  onPress={onNext}
                >
                  <LinearGradient
                    colors={[colors.accent.primary, colors.accent.secondary]}
                    style={styles.buttonGradient}
                  >
                    <Text style={styles.buttonText}>Continue</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <Text style={styles.orText}>or continue with</Text>

                <View style={styles.authList}>
                  {authMethods.map((m) => (
                    <TouchableOpacity
                      key={m.id}
                      style={styles.authButton}
                      onPress={() =>
                        alert(
                          `Login with ${m.name} - Web3Auth to be integrated here.`
                        )
                      }
                    >
                      <View style={styles.authLeft}>{m.icon}</View>
                      <Text style={styles.authText}>{m.name}</Text>
                      <Ionicons
                        name="chevron-forward"
                        size={20}
                        color={colors.text.muted}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {step === 2 && (
              <View style={styles.card}>
                <Ionicons
                  name="person-circle-outline"
                  size={70}
                  color={colors.accent.primary}
                  style={styles.cardIcon}
                />
                <Text style={styles.title}>Add a Profile Photo</Text>
                <Text style={styles.subtitle}>
                  Help others recognize you easily.
                </Text>

                <TouchableOpacity
                  onPress={pickImage}
                  style={styles.avatarContainer}
                >
                  {profileImage ? (
                    <Image
                      source={{ uri: profileImage }}
                      style={styles.avatar}
                    />
                  ) : (
                    <View style={styles.avatarPlaceholder}>
                      <Ionicons
                        name="camera-outline"
                        size={40}
                        color={colors.text.muted}
                      />
                    </View>
                  )}
                  <View style={styles.avatarEdit}>
                    <Ionicons name="add" size={20} color="#fff" />
                  </View>
                </TouchableOpacity>

                <View style={styles.navRow}>
                  <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons
                      name="chevron-back"
                      size={24}
                      color={colors.accent.primary}
                    />
                    <Text style={[styles.backText]}>Back</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.primaryButton, styles.continueButton]}
                    onPress={onNext}
                    disabled={false} // allow skipping or continue always enabled
                  >
                    <LinearGradient
                      colors={[colors.accent.primary, colors.accent.secondary]}
                      style={styles.buttonGradient}
                    >
                      <Text style={styles.buttonText}>Continue</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={onNext} style={styles.skipButton}>
                  <Text style={styles.skip}>Skip for now</Text>
                </TouchableOpacity>
              </View>
            )}

            {step === 3 && (
              <View style={styles.card}>
                <Ionicons
                  name="at-outline"
                  size={64}
                  color={colors.accent.primary}
                  style={styles.cardIcon}
                />
                <Text style={styles.title}>Choose a Username</Text>
                <Text style={styles.subtitle}>
                  This is how people will find you.
                </Text>

                <View style={styles.inputWrapper}>
                  <Text style={styles.inputPrefix}>@</Text>
                  <TextInput
                    style={styles.textInput}
                    value={username}
                    onChangeText={(t) =>
                      setUsername(t.toLowerCase().replace(/[^a-z0-9_]/g, ""))
                    }
                    placeholder="username"
                    placeholderTextColor={colors.text.muted}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>
                {username && (
                  <Text style={styles.helperText}>
                    Your handle will be @{username}
                  </Text>
                )}

                <View style={styles.navRow}>
                  <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons
                      name="chevron-back"
                      size={24}
                      color={colors.accent.primary}
                    />
                    <Text style={[styles.backText]}>Back</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.primaryButton,
                      username.length < 3 && styles.disabledButton,
                      styles.continueButton,
                    ]}
                    disabled={username.length < 3}
                    onPress={onNext}
                  >
                    <LinearGradient
                      colors={[colors.accent.primary, colors.accent.secondary]}
                      style={styles.buttonGradient}
                    >
                      <Text style={styles.buttonText}>Continue</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {step === 4 && (
              <View style={styles.card}>
                <Ionicons
                  name="lock-closed-outline"
                  size={64}
                  color={colors.accent.primary}
                  style={styles.cardIcon}
                />
                <Text style={styles.title}>
                  {isConfirming ? "Confirm Passcode" : "Set a Passcode"}
                </Text>
                <Text style={styles.subtitle}>
                  {isConfirming
                    ? "Re-enter your 6-digit code"
                    : "Create a 6-digit passcode to secure your wallet"}
                </Text>

                <View style={styles.passcodeContainer}>
                  {(isConfirming ? confirmPasscode : passcode).map(
                    (digit, i) => (
                      <TextInput
                        key={i}
                        ref={(r: any) =>
                          isConfirming
                            ? (confirmPasscodeRefs.current[i] = r!)
                            : (passcodeRefs.current[i] = r!)
                        }
                        style={[
                          styles.passcodeBox,
                          digit && styles.passcodeFilled,
                        ]}
                        maxLength={1}
                        secureTextEntry
                        keyboardType="number-pad"
                        onChangeText={(v) => {
                          const code = isConfirming
                            ? [...confirmPasscode]
                            : [...passcode];
                          code[i] = v;
                          isConfirming
                            ? setConfirmPasscode(code)
                            : setPasscode(code);
                          // Auto focus next box
                          if (v.length === 1) {
                            const nextInput = (
                              isConfirming ? confirmPasscodeRefs : passcodeRefs
                            ).current[i + 1];
                            if (nextInput) nextInput.focus();
                          }
                        }}
                        onKeyPress={({ nativeEvent }) => {
                          if (nativeEvent.key === "Backspace") {
                            const code = isConfirming
                              ? [...confirmPasscode]
                              : [...passcode];
                            if (code[i]) return; // if box not empty, do nothing
                            const prevInput = (
                              isConfirming ? confirmPasscodeRefs : passcodeRefs
                            ).current[i - 1];
                            if (prevInput) prevInput.focus();
                          }
                        }}
                      />
                    )
                  )}
                </View>

                <View style={styles.navRow}>
                  <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons
                      name="chevron-back"
                      size={24}
                      color={colors.accent.primary}
                    />
                    <Text style={[styles.backText]}>Back</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={onNext}
                  >
                    <LinearGradient
                      colors={[colors.accent.primary, colors.accent.secondary]}
                      style={styles.buttonGradient}
                    >
                      <Text style={styles.buttonText}>
                        {isConfirming ? "Finish Setup" : "Continue"}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.bg.primary },
  container: { flex: 1 },
  scroll: { flexGrow: 1, padding: 20, paddingBottom: 60 },
  header: { alignItems: "center", marginTop: 10, marginBottom: 20 },
  headerTitle: { color: colors.text.secondary, fontWeight: "600" },
  progressDots: {
    flexDirection: "row",
    marginTop: 8,
    gap: 8,
    justifyContent: "center",
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#E2E8F0" },
  activeDot: { backgroundColor: colors.accent.primary },
  card: {
    backgroundColor: colors.bg.card,
    borderRadius: 24,
    padding: 28,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 20,
  },
  cardIcon: { alignSelf: "center", marginBottom: 16 },
  title: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    color: colors.text.primary,
  },
  subtitle: {
    textAlign: "center",
    color: colors.text.secondary,
    marginVertical: 10,
    fontSize: 15,
  },
  input: {
    backgroundColor: colors.bg.secondary,
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    color: colors.text.primary,
    marginTop: 16,
    marginBottom: 24,
  },
  orText: {
    textAlign: "center",
    marginVertical: 12,
    color: colors.text.muted,
    fontWeight: "600",
  },
  authList: { gap: 12 },
  authButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.bg.secondary,
    padding: 14,
    borderRadius: 14,
  },
  authLeft: { width: 34, alignItems: "center" },
  authText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: colors.text.primary,
  },
  primaryButton: {
    borderRadius: 18,
    overflow: "hidden",
    marginTop: 8,
    minWidth: 120,
  },
  buttonGradient: { paddingVertical: 16, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  skip: {
    textAlign: "center",
    color: colors.text.secondary,
    marginTop: 14,
    fontWeight: "600",
  },
  disabledButton: { opacity: 0.6 },
  avatarContainer: {
    alignSelf: "center",
    position: "relative",
    marginVertical: 24,
  },
  avatar: { width: 140, height: 140, borderRadius: 70 },
  avatarPlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.bg.secondary,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEdit: {
    position: "absolute",
    bottom: 6,
    right: 6,
    backgroundColor: colors.accent.primary,
    borderRadius: 16,
    padding: 6,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.bg.secondary,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  inputPrefix: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text.secondary,
  },
  textInput: { flex: 1, fontSize: 18, padding: 12, color: colors.text.primary },
  helperText: { color: colors.text.muted, marginTop: 8, fontSize: 13 },
  passcodeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 5,
    marginVertical: 20,
  },
  passcodeBox: {
    width: 47,
    height: 52,
    borderRadius: 12,
    backgroundColor: colors.bg.secondary,
    textAlign: "center",
    fontSize: 22,
    fontWeight: "700",
    color: colors.text.primary,
  },
  passcodeFilled: {
    backgroundColor: colors.accent.light,
    borderWidth: 1,
    borderColor: colors.accent.primary,
  },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  backButton: { flexDirection: "row", alignItems: "center" },
  backText: { marginLeft: 4, color: colors.accent.primary, fontWeight: "600" },
  continueButton: { minWidth: 140 },
  skipButton: { marginTop: 10, alignSelf: "center" },
});
