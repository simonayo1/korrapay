import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, typography } from "../constants/theme";

export interface Transaction {
  type: string;
  category: string;
  title: string;
  amount: string;
  time: string;
  address: string;
  icon: string;
  color: string;
  txHash?: string;
  status?: string;
  network?: string;
  fee?: string;
}

interface TransactionItemProps {
  transaction: Transaction;
  isLast?: boolean;
  onPress: () => void;
}

export default function TransactionItem({
  transaction,
  isLast = false,
  onPress,
}: TransactionItemProps) {
  return (
    <TouchableOpacity
      style={[styles.txItem, isLast && styles.txItemLast]}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View
        style={[
          styles.txIconContainer,
          { backgroundColor: `${transaction.color}18` },
        ]}
      >
        <Ionicons
          name={transaction.icon as any}
          size={22}
          color={transaction.color}
        />
      </View>

      <View style={styles.txDetails}>
        <Text
          style={[
            styles.txTitle,
            { fontFamily: typography.fontFamily.bold },
          ]}
        >
          {transaction.title}
        </Text>
        <Text
          style={[
            styles.txSubtitle,
            { fontFamily: typography.fontFamily.medium },
          ]}
        >
          {transaction.address}
        </Text>
      </View>

      <View style={styles.txAmountSection}>
        <Text
          style={[
            styles.txAmount,
            { fontFamily: typography.fontFamily.extrabold },
            transaction.category === "reward"
              ? styles.txAmountReward
              : transaction.type === "received"
              ? styles.txAmountPositive
              : styles.txAmountNegative,
          ]}
        >
          {transaction.amount}
        </Text>
        <Text
          style={[
            styles.txTime,
            { fontFamily: typography.fontFamily.medium },
          ]}
        >
          {transaction.time}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  txItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  txItemLast: {
    borderBottomWidth: 0,
  },
  txIconContainer: {
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  txDetails: {
    flex: 1,
  },
  txTitle: {
    fontSize: 16,
    color: colors.text.primary,
    marginBottom: 5,
  },
  txSubtitle: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  txAmountSection: {
    alignItems: "flex-end",
  },
  txAmount: {
    fontSize: 16,
    marginBottom: 4,
    letterSpacing: -0.4,
  },
  txAmountPositive: {
    color: "#10B981",
  },
  txAmountNegative: {
    color: colors.text.primary,
  },
  txAmountReward: {
    color: "#3B82F6",
  },
  txTime: {
    fontSize: 13,
    color: "#94A3B8",
  },
});