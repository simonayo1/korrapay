import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, typography } from "../constants/theme";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Feather } from "@expo/vector-icons";

export const HomeScreen = () => {
  const [balanceVisible, setBalanceVisible] = React.useState(true);

  return (
    <View style={styles.container}>
      {/* Gradient Background */}
      <LinearGradient
        colors={["#F8FAFC", "#F1F5F9"]}
        style={StyleSheet.absoluteFillObject}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Welcome back 👋</Text>
            <Text style={styles.name}>0xAyò</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons
              name="notifications-outline"
              size={24}
              color={colors.accent.primary}
            />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
        </View>

        {/* Enhanced Wallet Card with Shadow */}
        <View style={styles.walletCardContainer}>
          <LinearGradient
            colors={[colors.accent.primary, colors.accent.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.walletCard}
          >
            <View style={styles.walletTop}>
              <View style={styles.balanceSection}>
                <Text style={styles.walletLabel}>Total Balance</Text>
                <Text style={styles.walletAmount}>
                  {balanceVisible ? "$12,475.29" : "******"}
                </Text>
                <Text style={styles.walletSub}>
                  {balanceVisible ? "≈ ₦19,280,000.00" : "**********"}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setBalanceVisible(!balanceVisible)}
              >
                <Ionicons
                  name={balanceVisible ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.walletActions}>
              <TouchableOpacity style={styles.walletActionBtn}>
                <Ionicons name="add-circle" size={20} color="#fff" />
                <Text style={styles.walletActionText}>Add Funds</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.walletActionBtn,
                  styles.walletActionBtnSecondary,
                ]}
              >
                <Ionicons name="trending-up" size={20} color="#fff" />
                <Text style={styles.walletActionText}>Invest</Text>
              </TouchableOpacity>
            </View>

            {/* KRP Cashback Badge */}
            <View style={styles.krpBadge}>
              <View style={styles.krpIconWrapper}>
                <MaterialCommunityIcons
                  name="star-circle"
                  size={16}
                  color="#FCC419"
                />
              </View>
              <View style={styles.krpTextWrapper}>
                <Text style={styles.krpLabel}>$KRP Cashback</Text>
                <Text style={styles.krpAmount}>
                  {balanceVisible ? "1,333.50" : "*****"} KORA
                </Text>
              </View>
              <TouchableOpacity>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color="rgba(255,255,255,0.6)"
                />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>

        {/* Quick Actions with Better Spacing */}
        <View style={styles.quickActions}>
          {[
            { icon: "arrow-up-circle", label: "Send", color: "#FF6B6B" },
            { icon: "arrow-down-circle", label: "Receive", color: "#51CF66" },
            { icon: "swap-horizontal", label: "Swap", color: "#4C6EF5" },
            { icon: "wallet", label: "Deposit", color: "#FCC419" },
          ].map((action, i) => (
            <TouchableOpacity key={i} style={styles.actionItem}>
              <View
                style={[
                  styles.actionIconWrapper,
                  { backgroundColor: `${action.color}15` },
                ]}
              >
                <Ionicons
                  name={action.icon as any}
                  size={24}
                  color={action.color}
                />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* KRP Cashback Banner */}
        <View style={styles.section}>
          <View style={styles.krpBannerContainer}>
            <LinearGradient
              colors={["#3B82F6", "#2563EB"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.krpBanner}
            >
              <View style={styles.krpBannerContent}>
                <MaterialCommunityIcons
                  name="star-circle"
                  size={24}
                  color="#fff"
                />
                <View style={styles.krpBannerText}>
                  <Text style={styles.krpBannerTitle}>
                    Earn $KORA on Every Payment! 🎉
                  </Text>
                  <Text style={styles.krpBannerSubtitle}>
                    Make crossborder payments & daily transactions to earn
                    cashback rewards
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>
        </View>

        {/* Bills Section with Card Style */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Pay Bills With Crypto</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.billsGrid}>
            {[
              { icon: "cellphone", label: "Airtime", color: "#4299E1" },
              { icon: "wifi", label: "Internet", color: "#9F7AEA" },
              {
                icon: "lightbulb-outline",
                label: "Electricity",
                color: "#F6AD55",
              },
              { icon: "television", label: "Cable TV", color: "#FC8181" },
              { icon: "bank-outline", label: "Loans", color: "#4FD1C5" },
              { icon: "water-outline", label: "Water", color: "#63B3ED" },
            ].map((bill, i) => (
              <TouchableOpacity key={i} style={styles.billItem}>
                <View
                  style={[
                    styles.billIconWrapper,
                    { backgroundColor: `${bill.color}20` },
                  ]}
                >
                  <MaterialCommunityIcons
                    name={bill.icon as any}
                    size={24}
                    color={bill.color}
                  />
                </View>
                <Text style={styles.billLabel}>{bill.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Savings Banner with Better Design */}
        <View style={styles.section}>
          <View style={styles.savingsBannerContainer}>
            <LinearGradient
              colors={["#2563EB", "#1E40AF"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.savingsBanner}
            >
              {/* Decorative Circle */}
              <View style={styles.decorativeCircle1} />
              <View style={styles.decorativeCircle2} />

              <View style={styles.savingsContent}>
                <View style={styles.savingsIconWrapper}>
                  <Feather name="shield" size={28} color="#fff" />
                </View>
                <View style={styles.savingsTextWrapper}>
                  <Text style={styles.savingsTitle}>Crypto Vault</Text>
                  <Text style={styles.savingsSubtitle}>
                    Securely save and earn up to 12% APY on your crypto assets.
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.savingsBtn}>
                <Text style={styles.savingsBtnText}>Start Saving</Text>
                <Ionicons name="arrow-forward" size={16} color="#1E40AF" />
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>

        {/* Recent Transactions Preview */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.transactionCard}>
            {[
              {
                icon: "arrow-up",
                label: "Sent USDC",
                subtitle: "To: 0x742d...a8f3",
                amount: "-200.00",
                crypto: "USDC",
                color: "#FF6B6B",
                time: "Today, 2:30 PM",
                status: "completed",
              },
              {
                icon: "arrow-down",
                label: "Received ETH",
                subtitle: "From: 0x8b4e...2c91",
                amount: "+0.5",
                crypto: "ETH",
                color: "#51CF66",
                time: "Today, 11:45 AM",
                status: "completed",
              },
              {
                icon: "swap-horizontal",
                label: "Swapped BTC to USDT",
                subtitle: "Via DEX Exchange",
                amount: "-0.0025",
                crypto: "BTC",
                color: "#F7931A",
                time: "Yesterday, 8:20 PM",
                status: "completed",
              },
              {
                icon: "card",
                label: "Bill Payment",
                subtitle: "Electricity - PHCN",
                amount: "-45.50",
                crypto: "USD",
                color: "#4299E1",
                time: "Yesterday, 3:15 PM",
                status: "completed",
              },
              {
                icon: "trending-up",
                label: "Staking Reward",
                subtitle: "Ethereum 2.0",
                amount: "+12.50",
                crypto: "USDT",
                color: "#9F7AEA",
                time: "2 days ago",
                status: "completed",
              },
            ].map((tx, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.transactionItem,
                  i === 4 && { borderBottomWidth: 0 },
                ]}
              >
                <View style={styles.transactionLeft}>
                  <View
                    style={[
                      styles.transactionIcon,
                      { backgroundColor: `${tx.color}20` },
                    ]}
                  >
                    <Ionicons
                      name={tx.icon as any}
                      size={20}
                      color={tx.color}
                    />
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionLabel}>{tx.label}</Text>
                    <Text style={styles.transactionSubtitle}>
                      {tx.subtitle}
                    </Text>
                    <Text style={styles.transactionDate}>{tx.time}</Text>
                  </View>
                </View>
                <View style={styles.transactionRight}>
                  <Text
                    style={[
                      styles.transactionAmount,
                      {
                        color: tx.amount.startsWith("+")
                          ? "#51CF66"
                          : colors.text.primary,
                      },
                    ]}
                  >
                    {tx.amount} {tx.crypto}
                  </Text>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          tx.status === "completed" ? "#51CF6615" : "#FCC41915",
                      },
                    ]}
                  >
                    <View
                      style={[
                        styles.statusDot,
                        {
                          backgroundColor:
                            tx.status === "completed" ? "#51CF66" : "#FCC419",
                        },
                      ]}
                    />
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color:
                            tx.status === "completed" ? "#51CF66" : "#FCC419",
                        },
                      ]}
                    >
                      {tx.status}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
};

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
    marginBottom: 24,
  },
  welcome: {
    color: colors.text.secondary,
    fontSize: 13,
    marginBottom: 2,
  },
  name: {
    color: colors.text.primary,
    fontSize: 25,
    fontFamily: typography.fontFamily.extrabold,
    letterSpacing: -0.5,
  },
  walletAmount: {
    color: "#fff",
    fontSize: 36,
    fontFamily: typography.fontFamily.black,
    marginBottom: 4,
    letterSpacing: -1,
  },
  walletActionText: {
    color: "#fff",
    fontFamily: typography.fontFamily.bold,
    fontSize: 14,
  },
  actionLabel: {
    color: colors.text.secondary,
    fontSize: 13,
    fontFamily: typography.fontFamily.semibold,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: 20,
    fontFamily: typography.fontFamily.extrabold,
    letterSpacing: -0.5,
  },
  seeAll: {
    color: colors.text.muted,
    fontSize: 14,
    fontFamily: typography.fontFamily.semibold,
  },
  billLabel: {
    color: colors.text.secondary,
    fontSize: 13,
    fontFamily: typography.fontFamily.semibold,
  },
  savingsTitle: {
    color: "#fff",
    fontSize: 20,
    fontFamily: typography.fontFamily.black,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  savingsBtnText: {
    color: "#1E40AF",
    fontFamily: typography.fontFamily.extrabold,
    fontSize: 15,
  },
  transactionLabel: {
    color: colors.text.primary,
    fontSize: 15,
    fontFamily: typography.fontFamily.bold,
    marginBottom: 3,
  },
  transactionSubtitle: {
    color: colors.text.muted,
    fontSize: 12,
    fontFamily: typography.fontFamily.medium,
    marginBottom: 3,
  },
  transactionAmount: {
    fontSize: 15,
    fontFamily: typography.fontFamily.extrabold,
    marginBottom: 6,
  },
  statusText: {
    fontSize: 10,
    fontFamily: typography.fontFamily.bold,
    textTransform: "capitalize",
  },
  notificationButton: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 14,
    position: "relative",
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  notificationBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FF6B6B",
    borderWidth: 2,
    borderColor: "#fff",
  },
  walletCardContainer: {
    marginHorizontal: 20,
    marginBottom: 28,
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  walletCard: {
    borderRadius: 20,
    padding: 24,
    backgroundColor: colors.accent.primary,
  },
  walletTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  balanceSection: {
    flex: 1,
  },
  walletLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  walletSub: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
  },
  eyeButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 8,
    borderRadius: 10,
  },
  walletActions: {
    flexDirection: "row",
    gap: 12,
  },
  walletActionBtn: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  walletActionBtnSecondary: {
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  krpBadge: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.2)",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  krpIconWrapper: {
    backgroundColor: "rgba(252, 196, 25, 0.2)",
    padding: 8,
    borderRadius: 10,
  },
  krpTextWrapper: {
    flex: 1,
  },
  krpLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 12,
    marginBottom: 2,
  },
  krpAmount: {
    color: "#fff",
    fontSize: 16,
    fontFamily: typography.fontFamily.extrabold,
  },
  krpBannerContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  krpBanner: {
    borderRadius: 16,
    padding: 16,
    overflow: "hidden",
  },
  krpBannerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  krpBannerText: {
    flex: 1,
  },
  krpBannerTitle: {
    color: "#fff",
    fontSize: 15,
    fontFamily: typography.fontFamily.extrabold,
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  krpBannerSubtitle: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 12,
    lineHeight: 16,
    fontFamily: typography.fontFamily.medium,
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  actionItem: {
    alignItems: "center",
    flex: 1,
  },
  actionIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  billsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  billItem: {
    width: "31%",
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  billIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  savingsBannerContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  savingsBanner: {
    borderRadius: 24,
    padding: 24,
    overflow: "hidden",
    position: "relative",
  },
  decorativeCircle1: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.1)",
    top: -40,
    right: -40,
  },
  decorativeCircle2: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.08)",
    bottom: -20,
    left: -20,
  },
  savingsContent: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    zIndex: 1,
  },
  savingsIconWrapper: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 12,
    borderRadius: 14,
    marginRight: 16,
  },
  savingsTextWrapper: {
    flex: 1,
  },
  savingsSubtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 13,
    lineHeight: 18,
  },
  savingsBtn: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    zIndex: 1,
  },
  transactionCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  transactionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.bg.secondary,
  },
  transactionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  transactionIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDate: {
    color: colors.text.secondary,
    fontSize: 11,
  },
  transactionRight: {
    alignItems: "flex-end",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
