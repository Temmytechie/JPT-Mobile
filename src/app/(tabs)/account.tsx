import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BrandHeader, Page } from "../../components/page";
import { theme } from "../../theme";

const accountItems = [
  { title: "Personal information", detail: "Name, email, and phone" },
  { title: "Security", detail: "Password and sign-in options" },
  { title: "Support", detail: "Get help with an order" },
  { title: "API documentation", detail: "Build with JPT services" },
];

export default function AccountScreen() {
  const [notice, setNotice] = useState("");

  return (
    <Page>
      <BrandHeader subtitle="ACCOUNT & SUPPORT" />
      <View style={styles.heading}>
        <Text style={styles.kicker}>YOUR PROFILE</Text>
        <Text style={styles.title}>Account</Text>
        <Text style={styles.subtitle}>
          Sign in to manage your profile, preferences, and support requests.
        </Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileAvatarText}>J</Text>
        </View>
        <View style={styles.profileCopy}>
          <Text style={styles.profileName}>JPT member</Text>
          <Text style={styles.profileCaption}>Not signed in</Text>
        </View>
        <View style={styles.memberBadge}>
          <Text style={styles.memberBadgeText}>GUEST</Text>
        </View>
      </View>

      <View style={styles.menu}>
        {accountItems.map((item, index) => (
          <Pressable
            key={item.title}
            accessibilityRole="button"
            onPress={() => setNotice(`${item.title} is available after sign-in.`)}
            style={({ pressed }) => [
              styles.menuRow,
              index > 0 && styles.menuBorder,
              pressed && styles.menuPressed,
            ]}
          >
            <View style={styles.menuIndex}>
              <Text style={styles.menuIndexText}>
                {String(index + 1).padStart(2, "0")}
              </Text>
            </View>
            <View style={styles.menuCopy}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuDetail}>{item.detail}</Text>
            </View>
            <Text style={styles.menuArrow}>›</Text>
          </Pressable>
        ))}
      </View>

      {notice !== "" && (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>{notice}</Text>
        </View>
      )}

      <Text style={styles.version}>JPT MOBILE · MVP 1.0</Text>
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
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: theme.radius.card,
    padding: 16,
  },
  profileAvatar: {
    width: 48,
    height: 48,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.color.navy,
  },
  profileAvatarText: {
    color: theme.color.surface,
    fontWeight: "900",
    fontSize: 18,
  },
  profileCopy: {
    flex: 1,
  },
  profileName: {
    color: theme.color.ink,
    fontSize: 14,
    fontWeight: "800",
  },
  profileCaption: {
    color: theme.color.muted,
    fontSize: 10,
    marginTop: 4,
  },
  memberBadge: {
    backgroundColor: theme.color.blueSoft,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: theme.radius.pill,
  },
  memberBadgeText: {
    color: theme.color.navy,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.7,
  },
  menu: {
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: theme.radius.card,
    backgroundColor: theme.color.surface,
    paddingHorizontal: 14,
  },
  menuRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
  },
  menuBorder: {
    borderTopWidth: 1,
    borderTopColor: theme.color.border,
  },
  menuPressed: {
    opacity: 0.72,
  },
  menuIndex: {
    width: 33,
    height: 33,
    borderRadius: 12,
    backgroundColor: theme.color.orangeSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  menuIndexText: {
    color: theme.color.orangeDark,
    fontSize: 9,
    fontWeight: "900",
  },
  menuCopy: {
    flex: 1,
    gap: 4,
  },
  menuTitle: {
    color: theme.color.ink,
    fontSize: 12,
    fontWeight: "800",
  },
  menuDetail: {
    color: theme.color.muted,
    fontSize: 10,
  },
  menuArrow: {
    color: theme.color.muted,
    fontSize: 22,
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
  version: {
    color: theme.color.muted,
    textAlign: "center",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.3,
    paddingBottom: 3,
  },
});
