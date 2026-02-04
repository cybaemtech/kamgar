import React, { useState, useEffect } from "react";
import { StyleSheet, View, Pressable, Platform, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import * as Location from "expo-location";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { InputField } from "@/components/InputField";
import { CategoryCard } from "@/components/CategoryCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { AppColors, Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { useApp } from "@/context/AppContext";

const CATEGORIES = [
  { id: "cleaning", icon: "home" as const, name: "Cleaning" },
  { id: "electrician", icon: "zap" as const, name: "Electrician" },
  { id: "plumbing", icon: "tool" as const, name: "Plumbing" },
  { id: "salon", icon: "scissors" as const, name: "Salon" },
];

export default function UserHomeScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { t, user } = useApp();
  const navigation = useNavigation<any>();

  const renderCategory = (cat: typeof CATEGORIES[0]) => (
    <CategoryCard
      key={cat.id}
      icon={cat.icon}
      name={cat.name}
      onPress={() => navigation.navigate("ServiceListing", { category: cat.id, categoryName: cat.name })}
    />
  );

  return (
    <KeyboardAwareScrollViewCompat
      style={styles.container}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.header}>
        <ThemedText style={styles.greeting}>Expert services at your doorstep</ThemedText>
        <ThemedText style={styles.subtitle}>Professional help for your home</ThemedText>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Service Categories</ThemedText>
        <View style={styles.categoryGrid}>
          {CATEGORIES.map(renderCategory)}
        </View>
      </View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: AppColors.textPrimary,
    marginBottom: Spacing.md,
  },
  locationContainer: {
    marginBottom: Spacing.md,
  },
  gpsButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: "#fff3e0",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    alignSelf: "flex-start",
    ...Shadows.small,
  },
  gpsButtonLoading: {
    opacity: 0.7,
  },
  gpsText: {
    color: AppColors.secondary,
    fontWeight: "600",
    fontSize: 14,
  },
  gpsTextSuccess: {
    color: AppColors.primary,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    justifyContent: "space-between",
  },
  formSection: {
    gap: Spacing.lg,
  },
  row: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  halfInput: {
    flex: 1,
  },
  buttonContainer: {
    marginTop: Spacing.lg,
  },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["5xl"],
  },
  successIcon: {
    marginBottom: Spacing.xl,
  },
  successText: {
    fontSize: 24,
    fontWeight: "700",
    color: AppColors.primary,
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  successSubtext: {
    fontSize: 16,
    color: AppColors.textSecondary,
    textAlign: "center",
  },
});
