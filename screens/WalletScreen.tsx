import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { Camera, CameraView } from "expo-camera";
import { colors, typography } from "../constants/theme";
import TransactionItem, { Transaction } from "../components/TransactionItem";
import TransactionReceiptModal from "../components/TransactionModal";
import { Toast } from "toastify-react-native";

export default function WalletScreen() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [redeemModalVisible, setRedeemModalVisible] = useState(false);
  const [scannerVisible, setScannerVisible] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);
  const [receiptModalVisible, setReceiptModalVisible] = useState(false);

  const walletAddress = "0xAyò1234567890d8f2";

  // Ask for camera permission for QR scanner
  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(walletAddress);
    Toast.success("Address copied");
  };

  const handleBarCodeScanned = ({ type, data }: any) => {
    setScannerVisible(false);
    Alert.alert("Scanned", `QR Code: ${data}`);
  };

  const handleTransactionPress = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setReceiptModalVisible(true);
  };

  const koraBalance = 2450.75;
  const koraThreshold = 3000;
  const canRedeem = koraBalance >= koraThreshold;
  const usdcBalance = 5000.0;
  const nairaRate = 1650;
  const nairaEquivalent = usdcBalance * nairaRate;

  const recentTxs: Transaction[] = [
    {
      type: "sent",
      category: "transfer",
      title: "Sent",
      amount: "-200.00",
      time: "2 hours ago",
      address: "0x742d...a8f3",
      icon: "arrow-up",
      color: "#EF4444",
      txHash:
        "0x742d35e9f8b2c1a4d6e7f9a8b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4",
      status: "completed",
      network: "Base",
      fee: "$2.50",
    },
    {
      type: "received",
      category: "transfer",
      title: "Received",
      amount: "+450.00",
      time: "5 hours ago",
      address: "0x8b4e...2c91",
      icon: "arrow-down",
      color: "#10B981",
      txHash:
        "0x8b4e72c9a1f3d5e6b7a8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0",
      status: "completed",
      network: "Base",
      fee: "$1.80",
    },
    {
      type: "airtime",
      category: "utility",
      title: "Airtime Purchase",
      amount: "-25.00",
      time: "1 day ago",
      address: "MTN Nigeria",
      icon: "phone-portrait",
      color: "#F59E0B",
      status: "completed",
    },
    {
      type: "bills",
      category: "utility",
      title: "Electricity Bill",
      amount: "-75.50",
      time: "2 days ago",
      address: "EKEDC Postpaid",
      icon: "flash",
      color: "#8B5CF6",
      status: "completed",
    },
    {
      type: "cashback",
      category: "reward",
      title: "KORA Cashback",
      amount: "+125.50 KORA",
      time: "2 days ago",
      address: "Transaction reward",
      icon: "gift",
      color: "#3B82F6",
      status: "completed",
    },
    {
      type: "bills",
      category: "utility",
      title: "Internet Subscription",
      amount: "-50.00",
      time: "3 days ago",
      address: "Spectranet",
      icon: "wifi",
      color: "#EC4899",
      status: "completed",
    },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#F8FAFC", "#F1F5F9"]}
        style={StyleSheet.absoluteFillObject}
      />

      {/* QR Scanner Modal */}
      <Modal visible={scannerVisible} animationType="slide">
        <View style={{ flex: 1, backgroundColor: "#000" }}>
          <TouchableOpacity
            style={{
              position: "absolute",
              top: 50,
              right: 20,
              zIndex: 20,
              backgroundColor: "#fff",
              padding: 10,
              borderRadius: 10,
            }}
            onPress={() => setScannerVisible(false)}
          >
            <Ionicons name="close" size={28} color="#000" />
          </TouchableOpacity>

          {hasPermission ? (
            <CameraView
              onBarcodeScanned={handleBarCodeScanned}
              style={{ flex: 1 }}
            />
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ color: "#fff" }}>
                Camera permission not granted
              </Text>
            </View>
          )}
        </View>
      </Modal>

      {/* Transaction Receipt Modal */}
      <TransactionReceiptModal
        visible={receiptModalVisible}
        transaction={selectedTransaction}
        onClose={() => setReceiptModalVisible(false)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text
              style={[
                styles.title,
                { fontFamily: typography.fontFamily.black },
              ]}
            >
              Wallet
            </Text>
            <Text
              style={[
                styles.subtitle,
                { fontFamily: typography.fontFamily.medium },
              ]}
            >
              Spend like a pro
            </Text>
          </View>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons
              name="settings-outline"
              size={24}
              color={colors.text.primary}
            />
          </TouchableOpacity>
        </View>

        {/* Main Balance Card */}
        <View style={styles.balanceCardContainer}>
          <LinearGradient
            colors={[colors.accent.primary, colors.accent.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.balanceCard}
          >
            {/* Balance Section */}
            <View style={styles.balanceTop}>
              <View style={styles.balanceSection}>
                <Text
                  style={[
                    styles.balanceLabel,
                    { fontFamily: typography.fontFamily.semibold },
                  ]}
                >
                  Available Balance
                </Text>
                <View style={styles.balanceRow}>
                  <Text
                    style={[
                      styles.balanceAmount,
                      { fontFamily: typography.fontFamily.black },
                    ]}
                  >
                    {balanceVisible ? "$5,000.00" : "*******"}
                  </Text>
                  <TouchableOpacity
                    style={styles.eyeButton}
                    onPress={() => setBalanceVisible(!balanceVisible)}
                  >
                    <Ionicons
                      name={balanceVisible ? "eye-outline" : "eye-off-outline"}
                      size={22}
                      color="#fff"
                    />
                  </TouchableOpacity>
                </View>
                <View style={styles.currencyInfoRow}>
                  <Text
                    style={[
                      styles.nairaEquivalent,
                      { fontFamily: typography.fontFamily.bold },
                    ]}
                  >
                    ≈ ₦
                    {balanceVisible
                      ? nairaEquivalent.toLocaleString()
                      : "*****"}
                  </Text>
                </View>
              </View>
            </View>

            {/* Wallet Address */}
            <View style={styles.walletAddressInCard}>
              <View style={styles.addressInCardLeft}>
                <Ionicons
                  name="wallet-outline"
                  size={18}
                  color="rgba(255,255,255,0.9)"
                />
                <Text
                  style={[
                    styles.addressInCardText,
                    { fontFamily: typography.fontFamily.bold },
                  ]}
                >
                  0xAH8...d8f2
                </Text>
              </View>

              <View style={styles.addressInCardActions}>
                <TouchableOpacity
                  style={styles.addressInCardBtn}
                  onPress={handleCopy}
                >
                  <Ionicons
                    name="copy-outline"
                    size={18}
                    color="rgba(255,255,255,0.9)"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.addressInCardBtn}
                  onPress={() => setScannerVisible(true)}
                >
                  <Ionicons
                    name="qr-code-outline"
                    size={18}
                    color="rgba(255,255,255,0.9)"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* KORA Rewards Card */}
        <TouchableOpacity
          style={styles.koraCardContainer}
          onPress={() => setRedeemModalVisible(true)}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={["#3B82F6", "#2563EB"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.koraCard}
          >
            <View style={styles.koraLeft}>
              <View style={styles.koraIconWrapper}>
                <MaterialCommunityIcons
                  name="star-circle"
                  size={32}
                  color="#fff"
                />
              </View>
              <View style={styles.koraTextSection}>
                <Text
                  style={[
                    styles.koraTitle,
                    { fontFamily: typography.fontFamily.semibold },
                  ]}
                >
                  KORA Rewards
                </Text>
                <Text
                  style={[
                    styles.koraBalance,
                    { fontFamily: typography.fontFamily.black },
                  ]}
                >
                  {balanceVisible ? `${koraBalance.toLocaleString()}` : "****"}
                </Text>
                <Text
                  style={[
                    styles.koraSubtext,
                    { fontFamily: typography.fontFamily.semibold },
                  ]}
                >
                  {canRedeem
                    ? "🎉 Ready to redeem!"
                    : `${(koraThreshold - koraBalance).toFixed(
                        0
                      )} more to redeem`}
                </Text>
              </View>
            </View>
            <View style={styles.koraRight}>
              {canRedeem && (
                <View style={styles.redeemBadge}>
                  <Text
                    style={[
                      styles.redeemBadgeText,
                      { fontFamily: typography.fontFamily.bold },
                    ]}
                  >
                    Redeem
                  </Text>
                </View>
              )}
              <Ionicons name="chevron-forward" size={22} color="#fff" />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Transaction History Section */}
        <View style={styles.historySection}>
          <View style={styles.historySectionHeader}>
            <Text
              style={[
                styles.historySectionTitle,
                { fontFamily: typography.fontFamily.extrabold },
              ]}
            >
              Recent Activity
            </Text>
            <TouchableOpacity>
              <Text
                style={[
                  styles.viewAllLink,
                  { fontFamily: typography.fontFamily.bold },
                ]}
              >
                View All
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.historyList}>
            {recentTxs.map((tx, i) => (
              <TransactionItem
                key={i}
                transaction={tx}
                isLast={i === recentTxs.length - 1}
                onPress={() => handleTransactionPress(tx)}
              />
            ))}
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>

      <Modal
        visible={redeemModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setRedeemModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setRedeemModalVisible(false)}
            >
              <Ionicons name="close" size={26} color="#64748B" />
            </TouchableOpacity>
            <View style={styles.modalHeader}>
              <LinearGradient
                colors={["#3B82F6", "#2563EB"]}
                style={styles.modalIconCircle}
              >
                <MaterialCommunityIcons
                  name="star-circle"
                  size={44}
                  color="#fff"
                />
              </LinearGradient>
              <Text
                style={[
                  styles.modalTitle,
                  { fontFamily: typography.fontFamily.black },
                ]}
              >
                KORA Rewards
              </Text>
              <Text
                style={[
                  styles.modalBalance,
                  { fontFamily: typography.fontFamily.black },
                ]}
              >
                {koraBalance.toLocaleString()} KORA
              </Text>
            </View>
            <View style={styles.modalInfoBox}>
              <Ionicons name="information-circle" size={22} color="#3B82F6" />
              <Text
                style={[
                  styles.modalInfoText,
                  { fontFamily: typography.fontFamily.medium },
                ]}
              >
                Hold your KORA tokens to benefit from future value appreciation.
                As our ecosystem grows, early holders may see significant
                returns!
              </Text>
            </View>
            {canRedeem ? (
              <>
                <View style={styles.modalSection}>
                  <Text
                    style={[
                      styles.modalSectionTitle,
                      { fontFamily: typography.fontFamily.extrabold },
                    ]}
                  >
                    Redeem Options
                  </Text>
                  <TouchableOpacity style={styles.redeemOption}>
                    <View style={styles.redeemOptionLeft}>
                      <View
                        style={[
                          styles.redeemOptionIcon,
                          { backgroundColor: "#2775CA15" },
                        ]}
                      >
                        <Ionicons name="cash" size={26} color="#2775CA" />
                      </View>
                      <View>
                        <Text
                          style={[
                            styles.redeemOptionTitle,
                            { fontFamily: typography.fontFamily.bold },
                          ]}
                        >
                          Convert to USDC
                        </Text>
                        <Text
                          style={[
                            styles.redeemOptionSubtext,
                            { fontFamily: typography.fontFamily.medium },
                          ]}
                        >
                          ≈ ${(koraBalance * 0.5).toFixed(2)} USDC
                        </Text>
                      </View>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={22}
                      color="#94A3B8"
                    />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.redeemOption}>
                    <View style={styles.redeemOptionLeft}>
                      <View
                        style={[
                          styles.redeemOptionIcon,
                          { backgroundColor: "#10B98115" },
                        ]}
                      >
                        <Ionicons name="wallet" size={26} color="#10B981" />
                      </View>
                      <View>
                        <Text
                          style={[
                            styles.redeemOptionTitle,
                            { fontFamily: typography.fontFamily.bold },
                          ]}
                        >
                          Withdraw to Bank
                        </Text>
                        <Text
                          style={[
                            styles.redeemOptionSubtext,
                            { fontFamily: typography.fontFamily.medium },
                          ]}
                        >
                          Direct bank transfer
                        </Text>
                      </View>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={22}
                      color="#94A3B8"
                    />
                  </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.holdButton}>
                  <LinearGradient
                    colors={[colors.accent.primary, colors.accent.secondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.holdButtonGradient}
                  >
                    <Ionicons name="trending-up" size={22} color="#fff" />
                    <Text
                      style={[
                        styles.holdButtonText,
                        { fontFamily: typography.fontFamily.bold },
                      ]}
                    >
                      Keep Holding for Growth
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              <View style={styles.modalLockedSection}>
                <Ionicons name="lock-closed" size={52} color="#94A3B8" />
                <Text
                  style={[
                    styles.modalLockedTitle,
                    { fontFamily: typography.fontFamily.extrabold },
                  ]}
                >
                  Not Yet Available
                </Text>
                <Text
                  style={[
                    styles.modalLockedText,
                    { fontFamily: typography.fontFamily.medium },
                  ]}
                >
                  You need {koraThreshold.toLocaleString()} KORA to redeem. Keep
                  earning through transactions!
                </Text>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${(koraBalance / koraThreshold) * 100}%` },
                    ]}
                  />
                </View>
                <Text
                  style={[
                    styles.progressText,
                    { fontFamily: typography.fontFamily.bold },
                  ]}
                >
                  {((koraBalance / koraThreshold) * 100).toFixed(0)}% Complete
                </Text>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60,
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  title: {
    fontSize: 36,
    color: colors.text.primary,
    letterSpacing: -1.2,
  },
  subtitle: {
    fontSize: 15,
    color: colors.text.secondary,
    marginTop: 4,
  },
  headerButton: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 5,
  },
  balanceCardContainer: {
    marginHorizontal: 20,
    marginBottom: 24,
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
  balanceCard: {
    borderRadius: 28,
    padding: 28,
  },
  balanceTop: {
    marginBottom: 24,
  },
  balanceSection: {
    flex: 1,
  },
  balanceLabel: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  balanceAmount: {
    color: "#fff",
    fontSize: 40,
    letterSpacing: -1,
  },
  eyeButton: {
    backgroundColor: "rgba(255,255,255,0.25)",
    padding: 10,
    borderRadius: 14,
  },
  currencyInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: -10,
  },
  nairaEquivalent: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 16,
    letterSpacing: 0.3,
  },
  walletAddressInCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  addressInCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  addressInCardText: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 15,
    letterSpacing: 0.5,
  },
  addressInCardActions: {
    flexDirection: "row",
    gap: 10,
  },
  addressInCardBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 8,
    borderRadius: 12,
  },
  koraCardContainer: {
    marginHorizontal: 20,
    marginBottom: 28,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  },
  koraCard: {
    borderRadius: 24,
    padding: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  koraLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    flex: 1,
  },
  koraIconWrapper: {
    backgroundColor: "rgba(255,255,255,0.25)",
    padding: 14,
    borderRadius: 18,
  },
  koraTextSection: {
    flex: 1,
  },
  koraTitle: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 14,
    marginBottom: 6,
  },
  koraBalance: {
    color: "#fff",
    fontSize: 24,
    marginBottom: 4,
    letterSpacing: -0.8,
  },
  koraSubtext: {
    color: "rgba(255,255,255,0.95)",
    fontSize: 13,
  },
  koraRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  redeemBadge: {
    backgroundColor: "rgba(255,255,255,0.25)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },
  redeemBadgeText: {
    color: "#fff",
    fontSize: 13,
  },
  historySection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  historySectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  historySectionTitle: {
    fontSize: 20,
    color: colors.text.primary,
    letterSpacing: -0.5,
  },
  viewAllLink: {
    fontSize: 15,
    color: colors.text.muted,
  },
  historyList: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    padding: 28,
    maxHeight: "90%",
  },
  modalClose: { alignSelf: "flex-end", padding: 8 },
  modalHeader: { alignItems: "center", marginBottom: 28 },
  modalIconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },
  modalTitle: {
    fontSize: 26,
    color: colors.text.primary,
    marginBottom: 10,
    letterSpacing: -0.8,
  },
  modalBalance: { fontSize: 36, color: "#3B82F6", letterSpacing: -1.2 },
  modalInfoBox: {
    backgroundColor: colors.input.background,
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    gap: 14,
    marginBottom: 28,
  },
  modalInfoText: {
    flex: 1,
    fontSize: 14,
    color: colors.text.secondary,
    lineHeight: 22,
  },
  modalSection: { marginBottom: 24 },
  modalSectionTitle: {
    fontSize: 18,
    color: colors.text.primary,
    marginBottom: 18,
  },
  redeemOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },
  redeemOptionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    flex: 1,
  },
  redeemOptionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  redeemOptionTitle: {
    fontSize: 16,
    color: colors.text.primary,
    marginBottom: 4,
  },
  redeemOptionSubtext: { fontSize: 14, color: colors.text.secondary },
  holdButton: { borderRadius: 18, overflow: "hidden" },
  holdButtonGradient: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    padding: 20,
  },
  holdButtonText: { color: "#fff", fontSize: 17 },
  modalLockedSection: { alignItems: "center", paddingVertical: 36 },
  modalLockedTitle: {
    fontSize: 22,
    color: colors.text.primary,
    marginTop: 18,
    marginBottom: 10,
  },
  modalLockedText: {
    fontSize: 15,
    color: colors.text.secondary,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: 28,
    paddingHorizontal: 20,
  },
  progressBar: {
    width: "100%",
    height: 10,
    backgroundColor: "#E2E8F0",
    borderRadius: 5,
    overflow: "hidden",
    marginBottom: 14,
  },
  progressFill: { height: "100%", backgroundColor: "#3B82F6" },
  progressText: { fontSize: 15, color: colors.text.secondary },
});
