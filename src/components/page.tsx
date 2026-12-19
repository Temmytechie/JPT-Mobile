import type { PropsWithChildren } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { theme } from "../theme";

type PageProps = PropsWithChildren<{
  contentStyle?: StyleProp<ViewStyle>;
}>;

export function Page({ children, contentStyle }: PageProps) {
  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[styles.content, contentStyle]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function BrandHeader({
  subtitle = "YOUR DIGITAL SERVICES",
}: {
  subtitle?: string;
}) {
  return (
    <View style={styles.header}>
      <View style={styles.brand}>
        <View style={styles.mark}>
          <View style={styles.markDot} />
          <View style={styles.markBar} />
        </View>
        <View>
          <View style={styles.brandNameRow}>
            <TextLabel style={styles.brandName}>JPT</TextLabel>
            <TextLabel style={styles.brandMobile}>MOBILE</TextLabel>
          </View>
          <TextLabel style={styles.brandSub}>{subtitle}</TextLabel>
        </View>
      </View>
      <View style={styles.avatar}>
        <TextLabel style={styles.avatarText}>J</TextLabel>
      </View>
    </View>
  );
}

export function TextLabel({
  children,
  style,
}: PropsWithChildren<{ style?: StyleProp<TextStyle> }>) {
  return <Text style={style}>{children}</Text>;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.color.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  mark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: theme.color.orange,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  markDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: theme.color.surface,
    position: "absolute",
    top: 9,
    right: 9,
  },
  markBar: {
    width: 20,
    height: 6,
    borderRadius: 4,
    backgroundColor: theme.color.surface,
    transform: [{ rotate: "-30deg" }],
  },
  brandNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  brandName: {
    color: theme.color.ink,
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  brandMobile: {
    color: theme.color.orangeDark,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  brandSub: {
    color: theme.color.muted,
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.1,
    marginTop: 3,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.color.navy,
  },
  avatarText: {
    color: theme.color.surface,
    fontSize: 15,
    fontWeight: "800",
  },
});
