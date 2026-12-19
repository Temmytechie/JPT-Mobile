import { useMemo, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { BrandHeader, Page } from "../../components/page";
import { serviceCategories } from "../../data/catalog";
import type { CategoryId } from "../../data/catalog";
import { theme } from "../../theme";

const filters: { id: CategoryId | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "phone", label: "SMS & numbers" },
  { id: "esim", label: "eSIM" },
  { id: "social", label: "Social" },
  { id: "marketplace", label: "Extras" },
];

export default function ServicesScreen() {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const [search, setSearch] = useState("");
  const [selectedService, setSelectedService] = useState("");

  const visibleCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    return serviceCategories
      .filter((category) => filter === "all" || category.id === filter)
      .map((category) => ({
        ...category,
        services: category.services.filter(
          (service) =>
            !query ||
            `${category.title} ${service.name} ${service.description}`
              .toLowerCase()
              .includes(query),
        ),
      }))
      .filter((category) => category.services.length > 0);
  }, [filter, search]);

  return (
    <Page>
      <BrandHeader subtitle="BROWSE THE CATALOG" />

      <View style={styles.heading}>
        <Text style={styles.kicker}>MADE FOR YOUR NEXT STEP</Text>
        <Text style={styles.title}>Explore services</Text>
        <Text style={styles.description}>
          Find what you need by use case, then narrow down by platform.
        </Text>
      </View>

      <TextInput
        accessibilityLabel="Search services"
        value={search}
        onChangeText={setSearch}
        placeholder="Search services or platforms"
        placeholderTextColor={theme.color.muted}
        style={styles.search}
        returnKeyType="search"
      />

      <View style={styles.filterList}>
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => setFilter(item.id)}
              style={[
                styles.filter,
                active && styles.filterActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  active && styles.filterTextActive,
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {visibleCategories.map((category) => (
        <View key={category.id} style={styles.category}>
          <View style={styles.categoryHead}>
            <View style={[styles.categoryIcon, { backgroundColor: category.tint }]}>
              <Text style={styles.categorySymbol}>{category.symbol}</Text>
            </View>
            <View style={styles.categoryTitleWrap}>
              <Text style={styles.categoryEyebrow}>{category.eyebrow}</Text>
              <Text style={styles.categoryTitle}>{category.title}</Text>
            </View>
            <Text style={styles.itemCount}>{category.services.length}</Text>
          </View>
          <Text style={styles.categoryDescription}>{category.description}</Text>

          {category.services.map((service, index) => {
            const selected = selectedService === service.name;
            return (
              <Pressable
                key={service.name}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                onPress={() => setSelectedService(service.name)}
                style={[
                  styles.serviceRow,
                  index > 0 && styles.serviceRowBorder,
                  selected && styles.serviceRowSelected,
                ]}
              >
                <View style={styles.serviceCopy}>
                  <Text style={styles.serviceName}>{service.name}</Text>
                  <Text style={styles.serviceDescription}>
                    {service.description}
                  </Text>
                </View>
                <Text style={styles.serviceArrow}>{selected ? "✓" : "›"}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}

      {visibleCategories.length === 0 && (
        <View style={styles.emptySearch}>
          <Text style={styles.emptyTitle}>No matching services</Text>
          <Text style={styles.emptyText}>
            Try another keyword or choose a different category.
          </Text>
        </View>
      )}

      {selectedService !== "" && (
        <View style={styles.selection}>
          <Text style={styles.selectionLabel}>SELECTED</Text>
          <Text style={styles.selectionTitle}>{selectedService}</Text>
          <Text style={styles.selectionText}>
            Sign in to view live pricing and place an order.
          </Text>
        </View>
      )}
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
    letterSpacing: -0.5,
  },
  description: {
    color: theme.color.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  search: {
    height: 48,
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: 15,
    backgroundColor: theme.color.surface,
    paddingHorizontal: 15,
    color: theme.color.ink,
    fontSize: 13,
  },
  filterList: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  filter: {
    borderRadius: theme.radius.pill,
    borderWidth: 1,
    borderColor: theme.color.border,
    backgroundColor: theme.color.surface,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  filterActive: {
    borderColor: theme.color.orange,
    backgroundColor: theme.color.orange,
  },
  filterText: {
    color: theme.color.muted,
    fontSize: 10,
    fontWeight: "700",
  },
  filterTextActive: {
    color: theme.color.surface,
  },
  category: {
    backgroundColor: theme.color.surface,
    borderWidth: 1,
    borderColor: theme.color.border,
    borderRadius: theme.radius.card,
    padding: 15,
  },
  categoryHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  categoryIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  categorySymbol: {
    color: theme.color.ink,
    fontSize: 11,
    fontWeight: "900",
  },
  categoryTitleWrap: {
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
  itemCount: {
    color: theme.color.orangeDark,
    backgroundColor: theme.color.orangeSoft,
    borderRadius: theme.radius.pill,
    overflow: "hidden",
    paddingHorizontal: 9,
    paddingVertical: 5,
    fontSize: 10,
    fontWeight: "800",
  },
  categoryDescription: {
    color: theme.color.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 10,
    marginBottom: 3,
  },
  serviceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 7,
    borderRadius: 12,
  },
  serviceRowBorder: {
    borderTopWidth: 1,
    borderTopColor: theme.color.border,
  },
  serviceRowSelected: {
    backgroundColor: "#FFF8F3",
  },
  serviceCopy: {
    flex: 1,
    gap: 4,
  },
  serviceName: {
    color: theme.color.ink,
    fontSize: 12,
    fontWeight: "800",
  },
  serviceDescription: {
    color: theme.color.muted,
    fontSize: 10,
    lineHeight: 15,
  },
  serviceArrow: {
    color: theme.color.orangeDark,
    fontSize: 21,
    fontWeight: "500",
    paddingHorizontal: 3,
  },
  emptySearch: {
    alignItems: "center",
    padding: 24,
    backgroundColor: theme.color.surface,
    borderRadius: theme.radius.card,
  },
  emptyTitle: {
    color: theme.color.ink,
    fontWeight: "800",
    fontSize: 14,
  },
  emptyText: {
    color: theme.color.muted,
    textAlign: "center",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  selection: {
    backgroundColor: theme.color.navy,
    padding: 16,
    borderRadius: 18,
    gap: 5,
  },
  selectionLabel: {
    color: "#C2CCD6",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  selectionTitle: {
    color: theme.color.surface,
    fontSize: 15,
    fontWeight: "800",
  },
  selectionText: {
    color: "#C2CCD6",
    fontSize: 10,
  },
});
