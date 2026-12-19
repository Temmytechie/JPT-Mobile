import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BrandHeader, Page } from "../../components/page";
import { theme } from "../../theme";

export default function WalletScreen() {
  const [notice, setNotice] = useState("");

  return (
    <Page>
      <BrandHeader subtitle="YOUR JPT WALLET" />
      <View style={styles.heading}>
        <Text style={styles.kicker}>PAYMENTS AND ACTIVITY</Text>
        <Text style={styles.title}>Wallet</Text>
        <Text style={styles.subtitle}>
          Keep your service spending and payment history together.
        </Text>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>AVAILABLE BALANCE</Text>
        <Text style={styles.balance}>₦ —</Text>
        <Text style={styles.balanceNote}>
          Sign in to load your live wallet balance.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            setNotice("Sign in to your JPT account to fund your wallet.")
          }
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.addButtonText}>＋ Add funds</Text>
        </Pressable>
      </View>

      {notice !== "" && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>{notice}</Text>
        </View>
      )}

      <View style={styles.historyCard}>
        <View style={styles.historyHeader}>
          <View>
            <Text style={styles.historyTitle}>Transactions</Text>
            <Text style={styles.historyCaption}>Your latest wallet activity</Text>
          </View>
          <Text style={styles.historyBadge}>ALL</Text>
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Nothing here yet</Text>
          <Text style={styles.emptyText}>
            Deposits and purchases will appear here after you sign in.
          </Text>
        </View>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  heading: {
    gap: 7,
  },
  kicker: {
    color: theme.color.orangeDark,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  title: {
    color: theme.color.ink,
    fontSize: 27,
    fontWeight: "900",
  },
  subtitle: {
    color: theme.color.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  balanceCard: {
    borderRadius: theme.radius.card,
    padding: 20,
    backgroundColor: theme.color.navy,
  },
  balanceLabel: {
    color: "#C2CCD6",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  balance: {
    color: theme.color.surface,
    fontSize: 32,
    fontWeight: "900",
    marginTop: 9,
  },
  balanceNote: {
    color: "#C2CCD6",
    fontSize: 11,
    marginTop: 5,
  },
  addButton: {
    alignSelf: "flex-start",
    backgroundColor: theme.color.orange,
    borderRadius: 12,
    marginTop: 18,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  addButtonText: {
    color: theme.color.surface,
    fontSize: 11,
    fontWeight: "800",
  },
  notice: {
    borderRadius: 12,
    backgroundColor: theme.color.orangeSoft,
    padding: 13,
  },
  noticeText: {
    color: theme.color.orangeDark,
    fontSize: 11,
    lineHeight: 17,
    fontWeight: "700",
  },
  historyCard: {
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: theme.radius.card,
    padding: 16,
  },
  historyHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  historyTitle: {
    color: theme.color.ink,
    fontSize: 15,
    fontWeight: "800",
  },
  historyCaption: {
    color: theme.color.muted,
    fontSize: 10,
    marginTop: 3,
  },
  historyBadge: {
    color: theme.color.orangeDark,
    backgroundColor: theme.color.orangeSoft,
    borderRadius: theme.radius.pill,
    overflow: "hidden",
    paddingHorizontal: 9,
    paddingVertical: 5,
    fontSize: 8,
    fontWeight: "900",
  },
  emptyState: {
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: theme.color.border,
    paddingTop: 23,
    marginTop: 15,
  },
  emptyTitle: {
    color: theme.color.ink,
    fontSize: 13,
    fontWeight: "800",
  },
  emptyText: {
    color: theme.color.muted,
    textAlign: "center",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },
  pressed: {
    opacity: 0.8,
  },
});
