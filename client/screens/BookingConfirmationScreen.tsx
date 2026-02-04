import React from "react";
import { StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { PrimaryButton } from "@/components/PrimaryButton";
import { AppColors, Spacing, Typography } from "@/constants/theme";

export default function BookingConfirmationScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Feather name="check-circle" size={80} color={AppColors.primary} />
        </View>
        <ThemedText style={styles.title}>Booking Confirmed!</ThemedText>
        <ThemedText style={styles.subtitle}>
          Your service request has been received. A professional will contact you shortly.
        </ThemedText>
      </View>
      <View style={styles.footer}>
        <PrimaryButton
          onPress={() => navigation.navigate("Main")}
          size="large"
        >
          Back to Home
        </PrimaryButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
    paddingHorizontal: Spacing.xl,
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
    marginBottom: Spacing["5xl"],
  },
  iconContainer: {
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.h1,
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  subtitle: {
    ...Typography.body1,
    textAlign: "center",
    color: AppColors.textSecondary,
    lineHeight: 24,
  },
  footer: {
    width: "100%",
  },
});
