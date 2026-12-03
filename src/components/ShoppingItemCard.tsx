
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import colors from "../constants/colors";
import { ShoppingItem } from "../types/ShoppingItem";

interface ShoppingItemCardProps {
  item: ShoppingItem;
  onTogglePurchased: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ShoppingItemCard({
  item,
  onTogglePurchased,
  onEdit,
  onDelete,
}: ShoppingItemCardProps) {
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.itemContent}
        onPress={onTogglePurchased}
      >
        <Ionicons
          name={
            item.isPurchased
              ? "checkmark-circle"
              : "ellipse-outline"
          }
          size={25}
          color={
            item.isPurchased
              ? colors.primary
              : colors.textSecondary
          }
        />

        <View style={styles.details}>
          <Text
            style={[
              styles.itemName,
              item.isPurchased && styles.purchasedText,
            ]}
          >
            {item.name}
          </Text>

          <Text style={styles.quantity}>
            Quantity: {item.quantity}
          </Text>
        </View>
      </Pressable>

      <View style={styles.actions}>
        <Pressable
          style={styles.actionButton}
          onPress={onEdit}
        >
          <Ionicons
            name="create-outline"
            size={21}
            color={colors.primary}
          />
        </Pressable>

        <Pressable
          style={styles.actionButton}
          onPress={onDelete}
        >
          <Ionicons
            name="trash-outline"
            size={21}
            color={colors.danger}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },

  itemContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  details: {
    marginLeft: 12,
  },

  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.black,
  },

  purchasedText: {
    textDecorationLine: "line-through",
    color: colors.textSecondary,
  },

  quantity: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },

  actions: {
    flexDirection: "row",
    alignItems: "center",
  },

  actionButton: {
    padding: 7,
    marginLeft: 5,
  },
});
