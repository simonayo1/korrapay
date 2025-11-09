// src/screens/SendScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, typography } from "../constants/theme";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export const SendScreen = () => {
  const [amount, setAmount] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [isAddressValid, setIsAddressValid] = useState(false);

  // USDC to NGN conversion rate
  const usdcToNgn = 1545.5;
  const nairaAmount = amount
    ? (parseFloat(amount) * usdcToNgn).toFixed(2)
    : "0.00";

  // Available balance
  const availableBalance = 5420.75;
  const networkFee = 0.5;

  const handleSetMax = () => {
    const maxSendable = Math.max(0, availableBalance - networkFee);
    setAmount(maxSendable.toFixed(2));
  };

  const handleAmountChange = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    if (parts.length > 2) return;

    if (parts[1]?.length > 2) {
      setAmount(parts[0] + "." + parts[1].slice(0, 2));
    } else {
      setAmount(cleaned);
    }
  };

  const handleAddressChange = (text: string) => {
    setRecipientAddress(text);
    const isEthAddress = /^0x[a-fA-F0-9]{40}$/.test(text);
    const isENS = /^[a-zA-Z0-9-]+\.eth$/.test(text);
    setIsAddressValid(isEthAddress || isENS);
  };

  const parsedAmount = parseFloat(amount) || 0;
  const totalAmount = parsedAmount + networkFee;
  const isAmountValid = parsedAmount > 0 && totalAmount <= availableBalance;
  const isFormValid = isAmountValid && recipientAddress.length > 0;

  const handleContinue = () => {
    if (!isFormValid) return;

    if (!isAddressValid && recipientAddress.length > 0) {
      Alert.alert(
        "Invalid Address",
        "Please enter a valid Ethereum address (0x...) or ENS name (.eth)",
        [{ text: "OK" }]
      );
      return;
    }

    if (totalAmount > availableBalance) {
      Alert.alert(
        "Insufficient Balance",
        `You need ${totalAmount.toFixed(
          2
        )} USDC but only have ${availableBalance.toFixed(2)} USDC available.`,
        [{ text: "OK" }]
      );
      return;
    }

    Alert.alert(
      "Confirm Transaction",
      `Send ${parsedAmount.toFixed(2)} USDC to ${recipientAddress.slice(
        0,
        10
      )}...?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          onPress: () => console.log("Transaction confirmed"),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#F8FAFC", "#F1F5F9"]}
        style={StyleSheet.absoluteFillObject}
      />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Send Money</Text>
          <View style={styles.assetBadge}>
            <LinearGradient
              colors={["#3B82F6", "#2563EB"]}
              style={styles.usdcIconGradient}
            >
              <MaterialCommunityIcons
                name="currency-usd"
                size={14}
                color="#fff"
              />
            </LinearGradient>
            <Text style={styles.assetText}>USDC</Text>
            <View style={styles.assetNetwork}>
              <Text style={styles.assetNetworkText}>Base</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="qr-code-outline" size={24} color="#1E293B" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.content}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Amount Section */}
          <View style={styles.amountSection}>
            <View style={styles.amountCard}>
              <View style={styles.amountHeader}>
                <Text style={styles.sectionLabel}>You're Sending</Text>
              </View>

              <View style={styles.amountInputContainer}>
                <View style={styles.currencySymbol}>
                  <Text style={styles.dollarSign}>$</Text>
                </View>
                <TextInput
                  style={styles.amountInput}
                  value={amount}
                  onChangeText={handleAmountChange}
                  placeholder="0.00"
                  placeholderTextColor="#CBD5E1"
                  keyboardType="decimal-pad"
                  maxLength={10}
                />
                <View style={styles.usdcBadge}>
                  <Text style={styles.usdcBadgeText}>USDC</Text>
                </View>
              </View>

              <View style={styles.conversionRow}>
                <Text style={styles.convertedAmount}>
                  {amount && parseFloat(amount) > 0
                    ? `≈ ₦${parseFloat(nairaAmount).toLocaleString("en-NG", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`
                    : "Enter amount to see NGN equivalent"}
                </Text>
              </View>

              {/* Error state */}
              {parsedAmount > 0 && totalAmount > availableBalance && (
                <View style={styles.errorBanner}>
                  <Ionicons name="alert-circle" size={16} color="#EF4444" />
                  <Text style={styles.errorText}>
                    Insufficient balance • Need {totalAmount.toFixed(2)} USDC
                  </Text>
                </View>
              )}

              {/* Balance Info */}
              <View style={styles.balanceCard}>
                <View style={styles.balanceLeft}>
                  <View style={styles.walletIconContainer}>
                    <Ionicons name="wallet" size={16} color="#3B82F6" />
                  </View>
                  <View>
                    <Text style={styles.balanceLabel}>Available Balance</Text>
                    <Text style={styles.balanceAmount}>
                      {availableBalance.toFixed(2)} USDC
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.maxButton}
                  onPress={handleSetMax}
                >
                  <LinearGradient
                    colors={["#3B82F6", "#2563EB"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.maxButtonGradient}
                  >
                    <Text style={styles.maxButtonText}>MAX</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Recipient Section */}
          <View style={styles.recipientSection}>
            <Text style={styles.sectionLabel}>Recipient</Text>
            <View
              style={[
                styles.inputCard,
                recipientAddress.length > 0 &&
                  (isAddressValid
                    ? styles.inputCardValid
                    : styles.inputCardInvalid),
              ]}
            >
              <View style={styles.inputIconWrapper}>
                {isAddressValid ? (
                  <View style={styles.validIconContainer}>
                    <Ionicons
                      name="checkmark-circle"
                      size={22}
                      color="#10B981"
                    />
                  </View>
                ) : (
                  <View style={styles.addressIconContainer}>
                    <Ionicons name="person-outline" size={20} color="#64748B" />
                  </View>
                )}
              </View>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputLabel}>Address or ENS</Text>
                <TextInput
                  style={styles.addressInput}
                  value={recipientAddress}
                  onChangeText={handleAddressChange}
                  placeholder="0x... or name.eth"
                  placeholderTextColor="#CBD5E1"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
              {recipientAddress.length > 0 && (
                <TouchableOpacity
                  onPress={() => {
                    setRecipientAddress("");
                    setIsAddressValid(false);
                  }}
                  style={styles.clearButton}
                >
                  <Ionicons name="close-circle" size={20} color="#94A3B8" />
                </TouchableOpacity>
              )}
            </View>

            {/* Quick Actions */}
            <View style={styles.quickActions}>
              <TouchableOpacity style={styles.quickActionButton}>
                <View style={styles.quickActionIcon}>
                  <Ionicons name="time-outline" size={18} color="#3B82F6" />
                </View>
                <Text style={styles.quickActionText}>Beneficiaries</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.quickActionButton}>
                <View style={styles.quickActionIcon}>
                  <Ionicons name="qr-code-outline" size={18} color="#3B82F6" />
                </View>
                <Text style={styles.quickActionText}>Scan</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Transaction Summary */}
          {isFormValid && (
            <View style={styles.summarySection}>
              <View style={styles.summaryHeader}>
                <View style={styles.summaryIconContainer}>
                  <Ionicons name="receipt-outline" size={18} color="#3B82F6" />
                </View>
                <Text style={styles.summaryTitle}>Transaction Details</Text>
              </View>

              <View style={styles.summaryBody}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Amount</Text>
                  <Text style={styles.summaryValue}>
                    {parsedAmount.toFixed(2)} USDC
                  </Text>
                </View>

                <View style={styles.summaryRow}>
                  <View style={styles.feeLabel}>
                    <Text style={styles.summaryLabel}>Network Fee</Text>
                    <Ionicons
                      name="information-circle-outline"
                      size={14}
                      color="#94A3B8"
                    />
                  </View>
                  <Text style={styles.summaryValue}>
                    {networkFee.toFixed(2)} USDC
                  </Text>
                </View>

                <View style={styles.summaryDivider} />

                <View style={styles.summaryRowTotal}>
                  <Text style={styles.summaryLabelTotal}>Total Amount</Text>
                  <View style={styles.totalValueContainer}>
                    <Text style={styles.summaryValueTotal}>
                      {totalAmount.toFixed(2)} USDC
                    </Text>
                    <Text style={styles.summaryValueNaira}>
                      ≈ ₦
                      {(totalAmount * usdcToNgn).toLocaleString("en-NG", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          )}

          {/* Info Banner */}
          <View style={styles.infoBanner}>
            <View style={styles.infoIconContainer}>
              <Ionicons name="shield-checkmark" size={18} color="#3B82F6" />
            </View>
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoTitle}>Secure & Fast</Text>
              <Text style={styles.infoText}>
                Transactions confirmed in ~2 minutes on Base network
              </Text>
            </View>
          </View>

          <View style={{ height: 140 }} />
        </ScrollView>

        {/* Bottom Send Button */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[
              styles.sendButton,
              !isFormValid && styles.sendButtonDisabled,
            ]}
            disabled={!isFormValid}
            activeOpacity={0.8}
            onPress={handleContinue}
          >
            <LinearGradient
              colors={
                isFormValid ? ["#3B82F6", "#2563EB"] : ["#E2E8F0", "#CBD5E1"]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.sendButtonGradient}
            >
              <Text
                style={[
                  styles.sendButtonText,
                  !isFormValid && styles.sendButtonTextDisabled,
                ]}
              >
                {isFormValid ? "Review & Send" : "Enter Details"}
              </Text>
              {isFormValid && (
                <Ionicons
                  name="arrow-forward"
                  size={20}
                  color="#fff"
                  style={{ marginLeft: 8 }}
                />
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 24,
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  headerCenter: {
    alignItems: "center",
    gap: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: typography.fontFamily.bold,
    color: "#0F172A",
    letterSpacing: -0.3,
  },
  assetBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  usdcIconGradient: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },
  assetText: {
    fontSize: 14,
    fontFamily: typography.fontFamily.bold,
    color: "#0F172A",
    letterSpacing: 0.3,
  },
  assetNetwork: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  assetNetworkText: {
    fontSize: 11,
    fontFamily: typography.fontFamily.semibold,
    color: "#64748B",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: typography.fontFamily.semibold,
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 12,
  },
  amountSection: {
    marginBottom: 24,
  },
  amountCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  amountHeader: {
    marginBottom: 20,
  },
  amountInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    gap: 8,
  },
  currencySymbol: {
    marginTop: -8,
  },
  dollarSign: {
    fontSize: 40,
    fontFamily: typography.fontFamily.bold,
    color: "#94A3B8",
  },
  amountInput: {
    fontSize: 52,
    fontFamily: typography.fontFamily.extrabold,
    color: "#0F172A",
    minWidth: 120,
    textAlign: "center",
    padding: 0,
    letterSpacing: -1,
  },
  usdcBadge: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    marginTop: -8,
  },
  usdcBadgeText: {
    fontSize: 13,
    fontFamily: typography.fontFamily.bold,
    color: "#3B82F6",
  },
  conversionRow: {
    alignItems: "center",
    marginBottom: 20,
  },
  convertedAmount: {
    fontSize: 15,
    fontFamily: typography.fontFamily.medium,
    color: "#64748B",
  },
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
    marginBottom: 20,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    fontFamily: typography.fontFamily.semibold,
    color: "#DC2626",
  },
  balanceCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  balanceLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  walletIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },
  balanceLabel: {
    fontSize: 11,
    fontFamily: typography.fontFamily.medium,
    color: "#64748B",
    marginBottom: 2,
  },
  balanceAmount: {
    fontSize: 15,
    fontFamily: typography.fontFamily.bold,
    color: "#0F172A",
  },
  maxButton: {
    borderRadius: 12,
    overflow: "hidden",
  },
  maxButtonGradient: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  maxButtonText: {
    fontSize: 13,
    fontFamily: typography.fontFamily.bold,
    color: "#fff",
    letterSpacing: 0.5,
  },
  recipientSection: {
    marginBottom: 24,
  },
  inputCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 16,
    elevation: 2,
    borderWidth: 2,
    borderColor: "#F1F5F9",
  },
  inputCardValid: {
    borderColor: "#10B981",
    backgroundColor: "#F0FDF4",
  },
  inputCardInvalid: {
    borderColor: "#F87171",
    backgroundColor: "#FEF2F2",
  },
  inputIconWrapper: {
    marginRight: 14,
  },
  validIconContainer: {},
  addressIconContainer: {
    width: 22,
    height: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  inputWrapper: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 10,
    fontFamily: typography.fontFamily.semibold,
    color: "#94A3B8",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  addressInput: {
    fontSize: 15,
    fontFamily: typography.fontFamily.medium,
    color: "#0F172A",
    padding: 0,
  },
  clearButton: {
    padding: 4,
  },
  quickActions: {
    flexDirection: "row",
    gap: 12,
  },
  quickActionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 14,
    gap: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  quickActionIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },
  quickActionText: {
    fontSize: 13,
    fontFamily: typography.fontFamily.semibold,
    color: "#334155",
  },
  summarySection: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#E0E7FF",
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  summaryIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },
  summaryTitle: {
    fontSize: 15,
    fontFamily: typography.fontFamily.bold,
    color: "#0F172A",
    letterSpacing: -0.2,
  },
  summaryBody: {
    gap: 2,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  summaryLabel: {
    fontSize: 14,
    fontFamily: typography.fontFamily.medium,
    color: "#64748B",
  },
  feeLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  summaryValue: {
    fontSize: 14,
    fontFamily: typography.fontFamily.semibold,
    color: "#1E293B",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginVertical: 12,
  },
  summaryRowTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 12,
  },
  summaryLabelTotal: {
    fontSize: 15,
    fontFamily: typography.fontFamily.bold,
    color: "#0F172A",
  },
  totalValueContainer: {
    alignItems: "flex-end",
  },
  summaryValueTotal: {
    fontSize: 20,
    fontFamily: typography.fontFamily.extrabold,
    color: "#3B82F6",
    marginBottom: 2,
    letterSpacing: -0.5,
  },
  summaryValueNaira: {
    fontSize: 13,
    fontFamily: typography.fontFamily.medium,
    color: "#64748B",
  },
  infoBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: "#E0E7FF",
  },
  infoIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 13,
    fontFamily: typography.fontFamily.bold,
    color: "#1E293B",
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    fontFamily: typography.fontFamily.medium,
    color: "#64748B",
    lineHeight: 17,
  },
  bottomContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },
  sendButton: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  sendButtonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
  sendButtonGradient: {
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: typography.fontFamily.bold,
    letterSpacing: 0.3,
  },
  sendButtonTextDisabled: {
    color: "#94A3B8",
  },
});

export default SendScreen;
