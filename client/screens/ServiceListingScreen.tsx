import React from "react";
import { StyleSheet, View, FlatList, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import Card from "@/components/Card";
import { AppColors, Spacing, Typography } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { Service } from "@shared/schema";

export default function ServiceListingScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<RootStackParamList, "ServiceListing">>();
  const { category } = route.params;

  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const filteredServices = services?.filter((s) => s.category.toLowerCase() === category.toLowerCase()) || [];

  const renderService = ({ item }: { item: Service }) => (
    <Card style={styles.serviceCard}>
      <Pressable
        style={styles.serviceContent}
        onPress={() => navigation.navigate("BookingConfirmation", { serviceId: item.id, date: new Date().toLocaleDateString() })}
      >
        <View style={styles.serviceInfo}>
          <ThemedText style={styles.serviceName}>{item.name}</ThemedText>
          <ThemedText style={styles.serviceDescription}>{item.description}</ThemedText>
          <ThemedText style={styles.servicePrice}>₹{item.price}</ThemedText>
        </View>
        <View style={styles.addButton}>
          <Feather name="plus" size={20} color={AppColors.primary} />
        </ThemedText>
      </Pressable>
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredServices}
        renderItem={renderService}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: Spacing.xl,
          paddingBottom: insets.bottom + Spacing.xl,
          paddingHorizontal: Spacing.lg,
        }}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <ThemedText style={styles.emptyText}>No services found in this category</ThemedText>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.surface,
  },
  serviceCard: {
    marginBottom: Spacing.md,
    padding: 0,
    borderRadius: 16,
    overflow: "hidden",
  },
  serviceContent: {
    padding: Spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  serviceInfo: {
    flex: 1,
    marginRight: Spacing.md,
  },
  serviceName: {
    ...Typography.h3,
    marginBottom: Spacing.xs,
  },
  serviceDescription: {
    ...Typography.body2,
    color: AppColors.textSecondary,
    marginBottom: Spacing.sm,
  },
  servicePrice: {
    ...Typography.body1,
    fontWeight: "700",
    color: AppColors.primary,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: AppColors.primary + "10",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyContainer: {
    marginTop: Spacing["5xl"],
    alignItems: "center",
  },
  emptyText: {
    ...Typography.body1,
    color: AppColors.textSecondary,
  },
});
