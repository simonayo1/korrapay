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
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

// Mock theme constants
const colors = {
  bg: {
    primary: "#EDF2F7",
    secondary: "#E2E8F0",
  },
  accent: {
    primary: "#1A365D",
    secondary: "#2C5282",
    dim: "#BEE3F8",
  },
  text: {
    primary: "#1A202C",
    secondary: "#2D3748",
    muted: "#4299E1",
  },
};

const typography = {
  fontFamily: {
    regular: "Inter-Regular",
    medium: "Inter-Medium",
    semibold: "Inter-SemiBold",
    bold: "Inter-Bold",
    extrabold: "Inter-ExtraBold",
    black: "Inter-Black",
  },
};

export const AirtimeInternetScreen = () => {
  const [activeTab, setActiveTab] = useState("airtime");
  const [selectedNetwork, setSelectedNetwork] = useState<any>(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<any>(null);

  const networks = [
    { id: "mtn", name: "MTN", color: "#FFCC00" },
    { id: "glo", name: "Glo", color: "#00B140" },
    { id: "airtel", name: "Airtel", color: "#ED1C24" },
    { id: "9mobile", name: "9mobile", color: "#00A859" },
  ];

  const quickAmounts = ["100", "200", "500", "1000", "2000", "5000"];

  const dataPlans = [
    { id: 1, size: "1GB", validity: "1 Day", price: "300", popular: false },
    { id: 2, size: "2GB", validity: "3 Days", price: "500", popular: true },
    { id: 3, size: "5GB", validity: "7 Days", price: "1500", popular: false },
    { id: 4, size: "10GB", validity: "30 Days", price: "2500", popular: true },
    { id: 5, size: "20GB", validity: "30 Days", price: "5000", popular: false },
    {
      id: 6,
      size: "50GB",
      validity: "30 Days",
      price: "10000",
      popular: false,
    },
  ];

  const beneficiaries = [
    { id: 1, name: "Mom", number: "0803***4567", network: "mtn" },
    { id: 2, name: "Dad", number: "0805***8901", network: "glo" },
    { id: 3, name: "Sister", number: "0701***2345", network: "airtel" },
  ];

  const handlePhoneInput = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, "");
    if (cleaned.length <= 11) {
      setPhoneNumber(cleaned);
    }
  };

  const handleAmountInput = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, "");
    setAmount(cleaned);
  };

  const isFormValid = () => {
    if (activeTab === "airtime") {
      return (
        selectedNetwork &&
        phoneNumber.length === 11 &&
        amount &&
        parseInt(amount) >= 50
      );
    } else {
      return selectedNetwork && phoneNumber.length === 11 && selectedPlan;
    }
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
          <Text style={styles.headerTitle}>Buy Airtime & Data</Text>
          <View style={styles.cryptoBadge}>
            <MaterialCommunityIcons
              name="currency-usd"
              size={16}
              color="#fff"
            />
            <Text style={styles.cryptoText}>Pay with Crypto</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="time-outline" size={24} color="#1E293B" />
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
          {/* Tab Selector */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === "airtime" && styles.tabActive]}
              onPress={() => setActiveTab("airtime")}
            >
              <LinearGradient
                colors={
                  activeTab === "airtime"
                    ? ["#3B82F6", "#2563EB"]
                    : ["transparent", "transparent"]
                }
                style={styles.tabGradient}
              >
                <Ionicons
                  name="call"
                  size={18}
                  color={activeTab === "airtime" ? "#fff" : "#64748B"}
                />
                <Text
                  style={[
                    styles.tabText,
                    activeTab === "airtime" && styles.tabTextActive,
                  ]}
                >
                  Airtime
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === "data" && styles.tabActive]}
              onPress={() => setActiveTab("data")}
            >
              <LinearGradient
                colors={
                  activeTab === "data"
                    ? ["#3B82F6", "#2563EB"]
                    : ["transparent", "transparent"]
                }
                style={styles.tabGradient}
              >
                <Ionicons
                  name="wifi"
                  size={18}
                  color={activeTab === "data" ? "#fff" : "#64748B"}
                />
                <Text
                  style={[
                    styles.tabText,
                    activeTab === "data" && styles.tabTextActive,
                  ]}
                >
                  Data
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Beneficiaries */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Beneficiaries</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.beneficiariesList}
            >
              {beneficiaries.map((b) => (
                <TouchableOpacity
                  key={b.id}
                  style={styles.beneficiaryCard}
                  onPress={() => {
                    setPhoneNumber(b.number.replace(/\*/g, ""));
                    setSelectedNetwork(
                      networks.find((n) => n.id === b.network)
                    );
                  }}
                >
                  <View style={styles.beneficiaryInfo}>
                    <Text style={styles.beneficiaryName}>{b.name}</Text>
                    <Text style={styles.beneficiaryNumber}>{b.number}</Text>
                  </View>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={styles.addBeneficiary}>
                <Ionicons name="add" size={20} color="#3B82F6" />
                <Text style={styles.addBeneficiaryText}>Add New</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* Network Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Network</Text>
            <View style={styles.networkGrid}>
              {networks.map((network) => (
                <TouchableOpacity
                  key={network.id}
                  style={[
                    styles.networkCard,
                    selectedNetwork?.id === network.id &&
                      styles.networkCardActive,
                  ]}
                  onPress={() => setSelectedNetwork(network)}
                >
                  <View
                    style={[
                      styles.networkLogo,
                      { backgroundColor: `${network.color}20` },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name="cellphone"
                      size={26}
                      color={network.color}
                    />
                  </View>
                  <Text style={styles.networkName}>{network.name}</Text>
                  {selectedNetwork?.id === network.id && (
                    <View style={styles.checkmark}>
                      <Ionicons name="checkmark" size={14} color="#fff" />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Phone Number Input */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Phone Number</Text>
            <View style={styles.inputCard}>
              <View style={styles.inputIcon}>
                <Ionicons name="call-outline" size={20} color="#3B82F6" />
              </View>
              <TextInput
                placeholder="0803 123 4567"
                value={phoneNumber}
                onChangeText={handlePhoneInput}
                style={styles.phoneInput}
                maxLength={11}
                keyboardType="phone-pad"
                placeholderTextColor="#CBD5E1"
              />
              {phoneNumber.length === 11 && (
                <Ionicons name="checkmark-circle" size={22} color="#10B981" />
              )}
            </View>
          </View>

          {/* Airtime Amount */}
          {activeTab === "airtime" && (
            <>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Enter Amount</Text>
                <View style={styles.amountCard}>
                  <Text style={styles.currencySymbol}>₦</Text>
                  <TextInput
                    placeholder="0"
                    value={amount}
                    onChangeText={handleAmountInput}
                    style={styles.amountInput}
                    keyboardType="number-pad"
                    placeholderTextColor="#CBD5E1"
                  />
                </View>
                {amount && parseInt(amount) < 50 && (
                  <View style={styles.minAmountWarning}>
                    <Ionicons
                      name="information-circle"
                      size={16}
                      color="#F59E0B"
                    />
                    <Text style={styles.warningText}>
                      Minimum amount is ₦50
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Quick Select</Text>
                <View style={styles.quickAmountsGrid}>
                  {quickAmounts.map((amt) => (
                    <TouchableOpacity
                      key={amt}
                      style={[
                        styles.quickAmountBtn,
                        amount === amt && styles.quickAmountBtnActive,
                      ]}
                      onPress={() => setAmount(amt)}
                    >
                      <Text
                        style={[
                          styles.quickAmountText,
                          amount === amt && styles.quickAmountTextActive,
                        ]}
                      >
                        ₦{parseInt(amt).toLocaleString()}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </>
          )}

          {/* Data Plans */}
          {activeTab === "data" && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Choose Data Plan</Text>
              <View style={styles.plansContainer}>
                {dataPlans.map((plan) => (
                  <TouchableOpacity
                    key={plan.id}
                    style={[
                      styles.planCard,
                      selectedPlan?.id === plan.id && styles.planCardActive,
                    ]}
                    onPress={() => setSelectedPlan(plan)}
                  >
                    {plan.popular && (
                      <LinearGradient
                        colors={["#F59E0B", "#D97706"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.popularBadge}
                      >
                        <Ionicons name="star" size={10} color="#fff" />
                        <Text style={styles.popularText}>Popular</Text>
                      </LinearGradient>
                    )}
                    <Text style={styles.planSize}>{plan.size}</Text>
                    <Text style={styles.planValidity}>{plan.validity}</Text>
                    <Text style={styles.planPrice}>
                      ₦{parseInt(plan.price).toLocaleString()}
                    </Text>
                    {selectedPlan?.id === plan.id && (
                      <View style={styles.planCheckmark}>
                        <Ionicons
                          name="checkmark-circle"
                          size={24}
                          color="#10B981"
                        />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Summary Card */}
          {isFormValid() && (
            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <Ionicons name="receipt-outline" size={20} color="#3B82F6" />
                <Text style={styles.summaryTitle}>Transaction Summary</Text>
              </View>
              <View style={styles.summaryBody}>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Network</Text>
                  <Text style={styles.summaryValue}>
                    {selectedNetwork?.name}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Phone Number</Text>
                  <Text style={styles.summaryValue}>
                    {phoneNumber.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3")}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>
                    {activeTab === "airtime" ? "Amount" : "Data Plan"}
                  </Text>
                  <Text style={styles.summaryValue}>
                    {activeTab === "airtime"
                      ? `₦${parseInt(amount).toLocaleString()}`
                      : `${selectedPlan?.size} - ₦${parseInt(
                          selectedPlan?.price
                        ).toLocaleString()}`}
                  </Text>
                </View>
                <View style={styles.summaryDivider} />
                <View style={styles.summaryRowTotal}>
                  <Text style={styles.summaryLabelTotal}>Total</Text>
                  <Text style={styles.summaryValueTotal}>
                    {activeTab === "airtime"
                      ? `₦${parseInt(amount).toLocaleString()}`
                      : `₦${parseInt(selectedPlan?.price).toLocaleString()}`}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Cashback Banner */}
          <View style={styles.cashbackBannerContainer}>
            <LinearGradient
              colors={["#FCC419", "#F59F00"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.cashbackBanner}
            >
              <View style={styles.cashbackIcon}>
                <MaterialCommunityIcons
                  name="star-circle"
                  size={24}
                  color="#fff"
                />
              </View>
              <View style={styles.cashbackText}>
                <Text style={styles.cashbackTitle}>
                  Earn 2% $KORA Cashback!
                </Text>
                <Text style={styles.cashbackSubtitle}>
                  Get rewarded on every airtime & data purchase
                </Text>
              </View>
            </LinearGradient>
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>

        {/* Bottom Button */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[
              styles.continueButton,
              !isFormValid() && styles.continueButtonDisabled,
            ]}
            disabled={!isFormValid()}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={
                isFormValid() ? ["#3B82F6", "#2563EB"] : ["#E2E8F0", "#CBD5E1"]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.continueButtonGradient}
            >
              <Text
                style={[
                  styles.continueButtonText,
                  !isFormValid() && styles.continueButtonTextDisabled,
                ]}
              >
                {isFormValid() ? "Continue to Payment" : "Fill in all details"}
              </Text>
              {isFormValid() && (
                <Ionicons name="arrow-forward" size={20} color="#fff" />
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
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: typography.fontFamily.bold,
    color: "#0F172A",
    letterSpacing: -0.3,
  },
  cryptoBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2563EB",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 6,
  },
  cryptoText: {
    fontSize: 11,
    fontFamily: typography.fontFamily.semibold,
    color: "#fff",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  tabContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 24,
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  tab: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  tabActive: {
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
  tabGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  tabText: {
    fontSize: 14,
    fontFamily: typography.fontFamily.semibold,
    color: "#64748B",
  },
  tabTextActive: {
    color: "#fff",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: typography.fontFamily.semibold,
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 12,
  },
  beneficiariesList: {
    gap: 10,
    paddingRight: 20,
  },
  beneficiaryCard: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    minWidth: 120,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  beneficiaryInfo: {
    gap: 4,
  },
  beneficiaryName: {
    fontSize: 14,
    fontFamily: typography.fontFamily.semibold,
    color: "#1E293B",
  },
  beneficiaryNumber: {
    fontSize: 12,
    fontFamily: typography.fontFamily.medium,
    color: "#94A3B8",
  },
  addBeneficiary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFF6FF",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    minWidth: 100,
    borderWidth: 2,
    borderColor: "#3B82F6",
    borderStyle: "dashed",
    gap: 6,
  },
  addBeneficiaryText: {
    fontSize: 13,
    fontFamily: typography.fontFamily.semibold,
    color: "#3B82F6",
  },
  networkGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  networkCard: {
    width: "23%",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  networkCardActive: {
    borderColor: "#3B82F6",
    backgroundColor: "#EFF6FF",
  },
  networkLogo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  networkName: {
    fontSize: 12,
    fontFamily: typography.fontFamily.semibold,
    color: "#1E293B",
    textAlign: "center",
  },
  checkmark: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
  },
  inputCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#F1F5F9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    gap: 12,
  },
  inputIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: typography.fontFamily.semibold,
    color: "#1E293B",
  },
  amountCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 12,
    gap: 8,
  },
  currencySymbol: {
    fontSize: 36,
    fontFamily: typography.fontFamily.bold,
    color: "#94A3B8",
  },
  amountInput: {
    fontSize: 48,
    fontFamily: typography.fontFamily.extrabold,
    color: "#0F172A",
    minWidth: 100,
    textAlign: "center",
    padding: 0,
  },
  minAmountWarning: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  warningText: {
    fontSize: 13,
    fontFamily: typography.fontFamily.semibold,
    color: "#D97706",
  },
  quickAmountsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  quickAmountBtn: {
    width: "31%",
    paddingVertical: 14,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#F1F5F9",
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  quickAmountBtnActive: {
    backgroundColor: "#EFF6FF",
    borderColor: "#3B82F6",
  },
  quickAmountText: {
    fontSize: 15,
    fontFamily: typography.fontFamily.semibold,
    color: "#334155",
  },
  quickAmountTextActive: {
    color: "#3B82F6",
  },
  plansContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  planCard: {
    width: "48%",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#F1F5F9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  planCardActive: {
    borderColor: "#10B981",
    backgroundColor: "#F0FDF4",
  },
  popularBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  popularText: {
    fontSize: 9,
    fontFamily: typography.fontFamily.bold,
    color: "#fff",
    textTransform: "uppercase",
  },
  planSize: {
    fontSize: 28,
    fontFamily: typography.fontFamily.extrabold,
    color: "#1E293B",
    marginBottom: 4,
  },
  planValidity: {
    fontSize: 12,
    fontFamily: typography.fontFamily.medium,
    color: "#64748B",
    marginBottom: 8,
  },
  planPrice: {
    fontSize: 18,
    fontFamily: typography.fontFamily.bold,
    color: "#3B82F6",
  },
  planCheckmark: {
    position: "absolute",
    top: 10,
    left: 10,
  },
  summaryCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#E0E7FF",
  },
  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  summaryTitle: {
    fontSize: 15,
    fontFamily: typography.fontFamily.bold,
    color: "#0F172A",
  },
  summaryBody: {
    gap: 4,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  summaryLabel: {
    fontSize: 14,
    fontFamily: typography.fontFamily.medium,
    color: "#64748B",
  },
  summaryValue: {
    fontSize: 14,
    fontFamily: typography.fontFamily.semibold,
    color: "#1E293B",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginVertical: 10,
  },
  summaryRowTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
  },
  summaryLabelTotal: {
    fontSize: 15,
    fontFamily: typography.fontFamily.bold,
    color: "#0F172A",
  },
  summaryValueTotal: {
    fontSize: 22,
    fontFamily: typography.fontFamily.extrabold,
    color: "#3B82F6",
  },
  cashbackBannerContainer: {
    marginBottom: 20,
  },
  cashbackBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 14,
  },
  cashbackIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  cashbackText: {
    flex: 1,
  },
  cashbackTitle: {
    fontSize: 15,
    fontFamily: typography.fontFamily.bold,
    color: "#fff",
    marginBottom: 4,
  },
  cashbackSubtitle: {
    fontSize: 12,
    fontFamily: typography.fontFamily.medium,
    color: "rgba(255,255,255,0.9)",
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
  continueButton: {
    borderRadius: 16,
    overflow: "hidden",
  },
  continueButtonDisabled: {
    opacity: 0.6,
  },
  continueButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 8,
  },
  continueButtonText: {
    fontSize: 16,
    fontFamily: typography.fontFamily.bold,
    color: "#fff",
    letterSpacing: 0.3,
  },
  continueButtonTextDisabled: {
    color: "#94A3B8",
  },
});

export default AirtimeInternetScreen;
