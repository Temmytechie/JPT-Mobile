import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BrandHeader, Page } from "../../components/page";
import { serviceCategories } from "../../data/catalog";
import { theme } from "../../theme";

const shortcuts = [
  { title: "Receive SMS", detail: "Verification numbers", category: "phone" },
  { title: "Rent a number", detail: "Keep it for longer", category: "phone" },
  { title: "eSIM plans", detail: "Data for your travels", category: "esim" },
  { title: "Social services", detail: "Browse by platform", category: "social" },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <Page>
      <BrandHeader />

      <View style={styles.intro}>
        <Text style={styles.kicker}>WELCOME TO JPT</Text>
        <Text style={styles.title}>Your digital life, in one place.</Text>
        <Text style={styles.description}>
          Stay connected, get verified, and manage your services from one simple
          account.
        </Text>
      </View>

      <View style={styles.walletCard}>
        <View style={styles.walletTop}>
          <View>
            <Text style={styles.walletLabel}>WALLET BALANCE</Text>
            <Text style={styles.walletAmount}>₦ —</Text>
          </View>
          <View style={styles.walletIcon}>
            <Text style={styles.walletIconText}>₦</Text>
          </View>
        </View>
        <View style={styles.walletBottom}>
          <Text style={styles.walletHint}>Sign in to view your balance</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.navigate("/wallet")}
            style={({ pressed }) => [
              styles.walletButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.walletButtonText}>Wallet</Text>
            <Text style={styles.walletArrow}>›</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Quick actions</Text>
          <Text style={styles.sectionCaption}>Pick up where you need to be</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate("/services")}
        >
          <Text style={styles.textLink}>See all</Text>
        </Pressable>
      </View>

      <View style={styles.shortcutGrid}>
        {shortcuts.map((shortcut, index) => (
          <Pressable
            key={shortcut.title}
            accessibilityRole="button"
            onPress={() => router.navigate("/services")}
            style={({ pressed }) => [
              styles.shortcut,
              pressed && styles.pressed,
            ]}
          >
            <View
              style={[
                styles.shortcutIcon,
                {
                  backgroundColor:
                    serviceCategories.find(
                      (category) => category.id === shortcut.category,
                    )?.tint ?? theme.color.orangeSoft,
                },
              ]}
            >
              <Text style={styles.shortcutNumber}>
                {String(index + 1).padStart(2, "0")}
              </Text>
            </View>
            <Text style={styles.shortcutTitle}>{shortcut.title}</Text>
            <Text style={styles.shortcutDetail}>{shortcut.detail}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>Explore categories</Text>
          <Text style={styles.sectionCaption}>
            Services grouped by what you want to do
          </Text>
        </View>
      </View>

      {serviceCategories.map((category) => (
        <Pressable
          key={category.id}
          accessibilityRole="button"
          onPress={() => router.navigate("/services")}
          style={({ pressed }) => [
            styles.categoryCard,
            pressed && styles.pressed,
          ]}
        >
          <View style={[styles.categoryMark, { backgroundColor: category.tint }]}>
            <Text style={styles.categoryNumber}>{category.symbol}</Text>
          </View>
          <View style={styles.categoryCopy}>
            <Text style={styles.categoryEyebrow}>{category.eyebrow}</Text>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <Text style={styles.categoryDescription} numberOfLines={2}>
              {category.description}
            </Text>
          </View>
          <Text style={styles.categoryArrow}>›</Text>
        </Pressable>
      ))}

      <View style={styles.activity}>
        <Text style={styles.sectionTitle}>Recent activity</Text>
        <Text style={styles.activityText}>
          Your orders and wallet activity will appear here after you sign in.
        </Text>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  intro: {
    gap: 7,
    paddingTop: 2,
  },
  kicker: {
    color: theme.color.orangeDark,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
  },
  title: {
    color: theme.color.ink,
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: -0.8,
    lineHeight: 36,
    maxWidth: 340,
  },
  description: {
    color: theme.color.muted,
    fontSize: 14,
    lineHeight: 21,
    maxWidth: 350,
  },
  walletCard: {
    backgroundColor: theme.color.navy,
    borderRadius: theme.radius.card,
    padding: 20,
    gap: 24,
  },
  walletTop: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  walletLabel: {
    color: "#C2CCD6",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  walletAmount: {
    color: theme.color.surface,
    fontSize: 29,
    fontWeight: "900",
    marginTop: 9,
  },
  walletIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2B4053",
  },
  walletIconText: {
    color: "#FFB27A",
    fontSize: 18,
    fontWeight: "800",
  },
  walletBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  walletHint: {
    color: "#C2CCD6",
    fontSize: 11,
    flex: 1,
  },
  walletButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 12,
    backgroundColor: theme.color.orange,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  walletButtonText: {
    color: theme.color.surface,
    fontSize: 12,
    fontWeight: "800",
  },
  walletArrow: {
    color: theme.color.surface,
    fontSize: 18,
    lineHeight: 18,
  },
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
  },
  sectionTitle: {
    color: theme.color.ink,
    fontSize: 17,
    fontWeight: "800",
  },
  sectionCaption: {
    color: theme.color.muted,
    fontSize: 11,
    marginTop: 4,
  },
  textLink: {
    color: theme.color.orangeDark,
    fontSize: 12,
    fontWeight: "800",
  },
  shortcutGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  shortcut: {
    width: "48%",
    minHeight: 112,
    flexGrow: 1,
    backgroundColor: theme.color.surface,
    borderColor: theme.color.border,
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
  },
  shortcutIcon: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 9,
  },
  shortcutNumber: {
    color: theme.color.ink,
    fontSize: 10,
    fontWeight: "900",
  },
  shortcutTitle: {
    color: theme.color.ink,
    fontSize: 13,
    fontWeight: "800",
  },
  shortcutDetail: {
    color: theme.color.muted,
    fontSize: 10,
    marginTop: 4,
  },
  categoryCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: 18,
    backgroundColor: theme.color.surface,
    padding: 14,
  },
  categoryMark: {
    width: 44,
    height: 44,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryNumber: {
    color: theme.color.ink,
    fontSize: 12,
    fontWeight: "900",
  },
  categoryCopy: {
    flex: 1,
  },
  categoryEyebrow: {
    color: theme.color.muted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },
  categoryTitle: {
    color: theme.color.ink,
    fontSize: 14,
    fontWeight: "800",
    marginTop: 3,
  },
  categoryDescription: {
    color: theme.color.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
  },
  categoryArrow: {
    color: theme.color.orangeDark,
    fontSize: 24,
    fontWeight: "500",
  },
  activity: {
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: 18,
    padding: 16,
    gap: 8,
  },
  activityText: {
    color: theme.color.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  pressed: {
    opacity: 0.78,
  },
});
