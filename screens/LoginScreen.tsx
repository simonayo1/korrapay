import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NavigationProp } from "../types";

export default function LoginPinScreen() {
  const [pin, setPin] = useState<string>("");
  const navigation = useNavigation<NavigationProp>();

  const handlePress = (val: string) => {
    if (val === "del") {
      setPin((prev) => prev.slice(0, -1));
    } else if (val === "bio") {
      // Handle biometric login
      console.log("Biometric login");
    } else if (pin.length < 4) {
      setPin((prev) => prev + val);
      if (pin.length === 3) {
        // Handle PIN submission
        console.log("PIN entered:", pin + val);
        navigation.navigate("dashboard")
      }
    }
  };

  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "bio", "0", "del"];

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Top Section */}
      <View style={styles.topContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>0x</Text>
        </View>
        <Text style={styles.welcomeText}>Welcome Back 0xAyò</Text>
        <Text style={styles.subText}>Enter your 4-Digit PIN</Text>

        {/* PIN Boxes */}
        <View style={styles.pinContainer}>
          {[0, 1, 2, 3].map((_, i) => (
            <View
              key={i}
              style={[
                styles.pinBox,
                pin.length > i && styles.pinBoxFilled,
              ]}
            >
              {pin.length > i ? <View style={styles.dot} /> : null}
            </View>
          ))}
        </View>
      </View>

      {/* Keypad */}
      <View style={styles.keypadContainer}>
        {digits.map((digit, index) => (
          <TouchableOpacity
            key={index}
            style={styles.key}
            onPress={() => handlePress(digit)}
          >
            {digit === "bio" ? (
              <Ionicons name="finger-print-outline" size={28} color="#1E293B" />
            ) : digit === "del" ? (
              <Ionicons name="arrow-back-outline" size={26} color="#1E293B" />
            ) : (
              <Text style={styles.keyText}>{digit}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Not your account?{" "}
          <Text style={styles.logoutText}>Log out</Text>
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "space-between",
  },
  topContainer: {
    alignItems: "center",
    marginTop: 60,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#1E293B",
    fontWeight: "600",
    fontSize: 18,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginTop: 20,
  },
  subText: {
    color: "#64748B",
    fontSize: 14,
    marginTop: 4,
  },
  pinContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 32,
    gap: 16,
  },
  pinBox: {
    width: 48,
    height: 48,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
  },
  pinBoxFilled: {
    borderColor: "#0F172A",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#0F172A",
  },
  keypadContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 24,
    marginHorizontal: 32,
    marginBottom: 30,
  },
  key: {
    width: "25%",
    alignItems: "center",
    paddingVertical: 16,
  },
  keyText: {
    fontSize: 24,
    fontWeight: "600",
    color: "#0F172A",
  },
  footer: {
    alignItems: "center",
    marginBottom: 40,
  },
  footerText: {
    color: "#475569",
    fontSize: 14,
  },
  logoutText: {
    fontWeight: "600",
    color: "#0F172A",
    textDecorationLine: "underline",
  },
});
