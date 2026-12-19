import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BrandHeader, Page } from "../../components/page";
import { theme } from "../../theme";

export default function OrdersScreen() {
  const router = useRouter();

  return (
    <Page>
      <BrandHeader subtitle="YOUR ORDER HISTORY" />
      <View style={styles.heading}>
        <Text style={styles.kicker}>TRACK EVERYTHING</Text>
        <Text style={styles.title}>Orders</Text>
        <Text style={styles.subtitle}>
          View status updates for your SMS, eSIM, and social service orders.
        </Text>
      </View>

      <View style={styles.filterRow}>
        {["All", "In progress", "Completed"].map((item, index) => (
          <View
            key={item}
            style={[styles.filter, index === 0 && styles.filterActive]}
          >
            <Text
              style={[
                styles.filterText,
                index === 0 && styles.filterTextActive,
              ]}
            >
              {item}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.emptyCard}>
        <View style={styles.emptyMark}>
          <Text style={styles.emptyMarkText}>J</Text>
        </View>
        <Text style={styles.emptyTitle}>No orders yet</Text>
        <Text style={styles.emptyText}>
          When you place an order, its progress and details will show up here.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/services")}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Explore services</Text>
          <Text style={styles.buttonArrow}>›</Text>
        </Pressable>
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
  filterRow: {
    flexDirection: "row",
    gap: 8,
  },
  filter: {
    borderWidth: 1,
    borderColor: theme.color.border,
    backgroundColor: theme.color.surface,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: theme.radius.pill,
  },
  filterActive: {
    backgroundColor: theme.color.navy,
    borderColor: theme.color.navy,
  },
  filterText: {
    color: theme.color.muted,
    fontSize: 10,
    fontWeight: "700",
  },
  filterTextActive: {
    color: theme.color.surface,
  },
  emptyCard: {
    alignItems: "center",
    backgroundColor: theme.color.surface,
    borderColor: theme.color.border,
    borderWidth: 1,
    borderRadius: theme.radius.card,
    padding: 24,
    marginTop: 3,
  },
  emptyMark: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: theme.color.orangeSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },
  emptyMarkText: {
    color: theme.color.orangeDark,
    fontSize: 18,
    fontWeight: "900",
  },
  emptyTitle: {
    color: theme.color.ink,
    fontSize: 16,
    fontWeight: "800",
  },
  emptyText: {
    color: theme.color.muted,
    textAlign: "center",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 6,
    maxWidth: 260,
  },
  button: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    backgroundColor: theme.color.orange,
    borderRadius: 13,
    paddingHorizontal: 16,
    paddingVertical: 11,
    marginTop: 18,
  },
  buttonText: {
    color: theme.color.surface,
    fontSize: 11,
    fontWeight: "800",
  },
  buttonArrow: {
    color: theme.color.surface,
    fontSize: 17,
    lineHeight: 17,
  },
  buttonPressed: {
    opacity: 0.78,
  },
});
