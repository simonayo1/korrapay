import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import { ToastAndroid } from "react-native";
import { colors, typography } from "../constants/theme";
import { Transaction } from "./TransactionItem";

interface TransactionReceiptModalProps {
  visible: boolean;
  transaction: Transaction | null;
  onClose: () => void;
}

export default function TransactionReceiptModal({
  visible,
  transaction,
  onClose,
}: TransactionReceiptModalProps) {
  if (!transaction) return null;

  const handleCopyHash = async () => {
    if (transaction.txHash) {
      await Clipboard.setStringAsync(transaction.txHash);
      ToastAndroid.show("Transaction hash copied!", ToastAndroid.SHORT);
    }
  };

  const handleCopyAddress = async () => {
    await Clipboard.setStringAsync(transaction.address);
    ToastAndroid.show("Address copied!", ToastAndroid.SHORT);
  };

  const isPositive =
    transaction.type === "received" || transaction.category === "reward";
  const statusColor =
    transaction.status === "completed"
      ? "#10B981"
      : transaction.status === "pending"
      ? "#F59E0B"
      : "#EF4444";

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={28} color={colors.text.primary} />
          </TouchableOpacity>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Header with Icon */}
            <View style={styles.header}>
              <LinearGradient
                colors={[transaction.color + "20", transaction.color + "10"]}
                style={styles.iconCircle}
              >
                <View
                  style={[
                    styles.iconInner,
                    { backgroundColor: transaction.color },
                  ]}
                >
                  <Ionicons
                    name={transaction.icon as any}
                    size={32}
                    color="#fff"
                  />
                </View>
              </LinearGradient>

              <Text
                style={[
                  styles.title,
                  { fontFamily: typography.fontFamily.bold },
                ]}
              >
                {transaction.title}
              </Text>

              <Text
                style={[
                  styles.amount,
                  { fontFamily: typography.fontFamily.black },
                  isPositive ? styles.amountPositive : styles.amountNegative,
                ]}
              >
                {transaction.amount}
              </Text>

              {/* Status Badge */}
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: statusColor + "20" },
                ]}
              >
                <View
                  style={[styles.statusDot, { backgroundColor: statusColor }]}
                />
                <Text
                  style={[
                    styles.statusText,
                    { fontFamily: typography.fontFamily.bold, color: statusColor },
                  ]}
                >
                  {transaction.status || "Completed"}
                </Text>
              </View>
            </View>

            {/* Receipt Details Card */}
            <View style={styles.receiptCard}>
              <View style={styles.dashedBorderTop} />

              {/* Transaction Details */}
              <View style={styles.detailsSection}>
                <DetailRow
                  label="Type"
                  value={transaction.title === "sent" ? "Debit" : "Credit"}
                  icon="swap-horizontal"
                />
                <DetailRow
                  label="Time"
                  value={transaction.time}
                  icon="time-outline"
                />
                <DetailRow
                  label={transaction.type === "sent" ? "To" : "From"}
                  value={transaction.address}
                  icon="person-outline"
                  copyable
                  onCopy={handleCopyAddress}
                />
                {transaction.network && (
                  <DetailRow
                    label="Network"
                    value={transaction.network}
                    icon="globe-outline"
                  />
                )}
                {transaction.fee && (
                  <DetailRow
                    label="Network Fee"
                    value={transaction.fee}
                    icon="flash-outline"
                  />
                )}
              </View>

              {/* Transaction Hash */}
              {transaction.txHash && (
                <>
                  <View style={styles.divider} />
                  <TouchableOpacity
                    style={styles.hashSection}
                    onPress={handleCopyHash}
                    activeOpacity={0.7}
                  >
                    <View style={styles.hashLeft}>
                      <Ionicons
                        name="document-text-outline"
                        size={20}
                        color={colors.text.secondary}
                      />
                      <View style={styles.hashTextContainer}>
                        <Text
                          style={[
                            styles.hashLabel,
                            { fontFamily: typography.fontFamily.semibold },
                          ]}
                        >
                          Transaction Hash
                        </Text>
                        <Text
                          style={[
                            styles.hashValue,
                            { fontFamily: typography.fontFamily.medium },
                          ]}
                          numberOfLines={1}
                          ellipsizeMode="middle"
                        >
                          {transaction.txHash}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.copyButton}>
                      <Ionicons
                        name="copy-outline"
                        size={18}
                        color={colors.accent.primary}
                      />
                    </View>
                  </TouchableOpacity>
                </>
              )}

              <View style={styles.dashedBorderBottom} />
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
                <Ionicons
                  name="share-social-outline"
                  size={20}
                  color={colors.accent.primary}
                />
                <Text
                  style={[
                    styles.actionButtonText,
                    { fontFamily: typography.fontFamily.bold },
                  ]}
                >
                  Share Receipt
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
                <Ionicons
                  name="download-outline"
                  size={20}
                  color={colors.accent.primary}
                />
                <Text
                  style={[
                    styles.actionButtonText,
                    { fontFamily: typography.fontFamily.bold },
                  ]}
                >
                  Download
                </Text>
              </TouchableOpacity>
            </View>

            {/* Help Section */}
            <View style={styles.helpSection}>
              <MaterialCommunityIcons
                name="information-outline"
                size={16}
                color={colors.text.muted}
              />
              <Text
                style={[
                  styles.helpText,
                  { fontFamily: typography.fontFamily.medium },
                ]}
              >
                Need help with this transaction?{" "}
                <Text style={styles.helpLink}>Contact Support</Text>
              </Text>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

// Detail Row Component
interface DetailRowProps {
  label: string;
  value: string;
  icon: string;
  copyable?: boolean;
  onCopy?: () => void;
}

function DetailRow({ label, value, icon, copyable, onCopy }: DetailRowProps) {
  return (
    <View style={styles.detailRow}>
      <View style={styles.detailLeft}>
        <View style={styles.detailIconWrapper}>
          <Ionicons name={icon as any} size={18} color={colors.text.secondary} />
        </View>
        <Text
          style={[
            styles.detailLabel,
            { fontFamily: typography.fontFamily.semibold },
          ]}
        >
          {label}
        </Text>
      </View>
      <View style={styles.detailRight}>
        <Text
          style={[
            styles.detailValue,
            { fontFamily: typography.fontFamily.bold },
          ]}
          numberOfLines={1}
        >
          {value}
        </Text>
        {copyable && (
          <TouchableOpacity
            style={styles.detailCopyButton}
            onPress={onCopy}
            activeOpacity={0.7}
          >
            <Ionicons
              name="copy-outline"
              size={16}
              color={colors.text.secondary}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    maxHeight: "92%",
    paddingTop: 24,
  },
  closeButton: {
    alignSelf: "flex-end",
    padding: 12,
    marginRight: 20,
    marginBottom: 8,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  iconInner: {
    width: 68,
    height: 68,
    borderRadius: 34,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    color: colors.text.primary,
    marginBottom: 12,
  },
  amount: {
    fontSize: 42,
    letterSpacing: -1.5,
    marginBottom: 16,
  },
  amountPositive: {
    color: "#10B981",
  },
  amountNegative: {
    color: colors.text.primary,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 14,
    textTransform: "capitalize",
  },
  receiptCard: {
    backgroundColor: "#fff",
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
  },
  dashedBorderTop: {
    height: 1,
    backgroundColor: "#E2E8F0",
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginTop: -1,
  },
  dashedBorderBottom: {
    height: 1,
    backgroundColor: "#E2E8F0",
    borderStyle: "dashed",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: -1,
  },
  detailsSection: {
    padding: 24,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  detailLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  detailIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },
  detailLabel: {
    fontSize: 15,
    color: colors.text.secondary,
  },
  detailRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flex: 1,
    justifyContent: "flex-end",
  },
  detailValue: {
    fontSize: 15,
    color: colors.text.primary,
    textAlign: "right",
  },
  detailCopyButton: {
    padding: 6,
    backgroundColor: "#F1F5F9",
    borderRadius: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginHorizontal: 24,
  },
  hashSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 24,
    gap: 12,
  },
  hashLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  hashTextContainer: {
    flex: 1,
  },
  hashLabel: {
    fontSize: 13,
    color: colors.text.secondary,
    marginBottom: 4,
  },
  hashValue: {
    fontSize: 13,
    color: colors.text.primary,
  },
  copyButton: {
    padding: 10,
    backgroundColor: colors.accent.primary + "15",
    borderRadius: 12,
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.accent.primary + "30",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  actionButtonText: {
    fontSize: 15,
    color: colors.accent.primary,
  },
  helpSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 16,
  },
  helpText: {
    fontSize: 13,
    color: colors.text.muted,
  },
  helpLink: {
    color: colors.accent.primary,
    textDecorationLine: "underline",
  },
});