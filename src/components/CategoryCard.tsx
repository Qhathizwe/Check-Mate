
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../constants/colors";

interface CategoryCardProps {
  name: string;
  itemCount: number;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function CategoryCard({
  name,
  itemCount,
  onPress,
  onEdit,
  onDelete,
}: CategoryCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name="folder-outline"
          size={25}
          color={colors.primary}
        />
      </View>

      <View style={styles.details}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.count}>
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={(event) => {
            event.stopPropagation();
            onEdit();
          }}
          hitSlop={8}
        >
          <Ionicons
            name="create-outline"
            size={21}
            color={colors.textSecondary}
          />
        </Pressable>

        <Pressable
          onPress={(event) => {
            event.stopPropagation();
            onDelete();
          }}
          hitSlop={8}
        >
          <Ionicons
            name="trash-outline"
            size={21}
            color={colors.danger}
          />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconContainer: {
    backgroundColor: colors.lightGreen,
    padding: 12,
    borderRadius: 12,
  },
  details: {
    flex: 1,
    marginLeft: 13,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.black,
  },
  count: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 5,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
});
