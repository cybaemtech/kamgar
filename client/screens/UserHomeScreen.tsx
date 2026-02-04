import React, { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";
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

  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [villageName, setVillageName] = useState("");
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    workType: "",
    date: new Date().toLocaleDateString(),
    duration: "",
    numWorkers: "",
    expectedWage: "",
  });

  const handleGetLocation = async () => {
    setLoadingLocation(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission denied", "Allow location access to find nearby workers");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);

      const [address] = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      if (address?.city || address?.district) {
        setVillageName(address.city || address.district || "");
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingLocation(false);
    }
  };

  const handlePost = async () => {
    if (!formData.workType || !formData.numWorkers || !formData.expectedWage) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        workType: "",
        date: new Date().toLocaleDateString(),
        duration: "",
        numWorkers: "",
        expectedWage: "",
      });
    }, 3000);
  };

  if (showSuccess) {
    return (
      <View style={styles.successContainer}>
        <Feather name="check-circle" size={80} color={AppColors.primary} style={styles.successIcon} />
        <ThemedText style={styles.successText}>{t.workerConfirmed}</ThemedText>
        <ThemedText style={styles.successSubtext}>Requirement posted successfully</ThemedText>
      </View>
    );
  }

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
          {CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              icon={cat.icon}
              name={cat.name}
              onPress={() => navigation.navigate("ServiceListing", { category: cat.id, categoryName: cat.name })}
            />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>{t.postRequirement}</ThemedText>
        
        <View style={styles.locationContainer}>
          <Pressable 
            style={[styles.gpsButton, loadingLocation && styles.gpsButtonLoading]} 
            onPress={handleGetLocation}
            disabled={loadingLocation}
          >
            <Feather name="map-pin" size={18} color={AppColors.secondary} />
            <ThemedText style={[styles.gpsText, villageName !== "" && styles.gpsTextSuccess]}>
              {loadingLocation ? t.gettingLocation : villageName || t.useGps}
            </ThemedText>
          </Pressable>
        </View>

        <View style={styles.formSection}>
          <InputField
            label={t.enterVillage}
            placeholder="e.g. Shirur"
            value={villageName}
            onChangeText={setVillageName}
            icon="map"
          />

          <InputField
            label={t.workType}
            placeholder="e.g. Harvesting"
            value={formData.workType}
            onChangeText={(text) => setFormData({ ...formData, workType: text })}
            icon="briefcase"
          />

          <View style={styles.row}>
            <View style={styles.halfInput}>
              <InputField
                label={t.numWorkers}
                placeholder="0"
                keyboardType="number-pad"
                value={formData.numWorkers}
                onChangeText={(text) => setFormData({ ...formData, numWorkers: text })}
                icon="users"
              />
            </View>
            <View style={styles.halfInput}>
              <InputField
                label={t.expectedWage}
                placeholder="₹"
                keyboardType="number-pad"
                value={formData.expectedWage}
                onChangeText={(text) => setFormData({ ...formData, expectedWage: text })}
                icon="dollar-sign"
              />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <PrimaryButton onPress={handlePost} icon="send" size="large">
              {t.postRequirement}
            </PrimaryButton>
          </View>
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
  header: {
    marginBottom: Spacing.xl,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "700",
    color: AppColors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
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
