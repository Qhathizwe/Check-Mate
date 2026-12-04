
import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

import Header from "../../components/Header";
import ShoppingItemCard from "../../components/ShoppingItemCard";
import AddItemModal from "../../components/AddItemModal";

import colors from "../../constants/colors";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";

import {
  addShoppingItem,
  editShoppingItem,
  deleteShoppingItem,
  togglePurchased,
} from "../../redux/slices/shoppingItemSlice";

export default function CategoryScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { id } = useLocalSearchParams<{ id: string }>();
  const categoryId = Array.isArray(id) ? id[0] : id;

  const categories = useAppSelector(
    (state) => state.shoppingCategory.categories
  );

  const allItems = useAppSelector(
    (state) => state.shoppingItem.items
  );

  const category = categories.find(
    (item) => item.id === categoryId
  );

  const items = allItems.filter(
    (item) => item.categoryId === categoryId
  );

  const [modalVisible, setModalVisible] = useState(false);

  const [editingItem, setEditingItem] = useState<{
    id: string;
    name: string;
    quantity: number;
  } | null>(null);

  const handleAddItem = () => {
    setEditingItem(null);
    setModalVisible(true);
  };

  const handleEditItem = (
    id: string,
    name: string,
    quantity: number
  ) => {
    setEditingItem({ id, name, quantity });
    setModalVisible(true);
  };

  const handleSaveItem = (name: string, quantity: number) => {
    if (editingItem) {
      dispatch(
        editShoppingItem({
          id: editingItem.id,
          name,
          quantity,
        })
      );
    } else if (categoryId) {
      dispatch(
        addShoppingItem(categoryId, name, quantity)
      );
    }

    setModalVisible(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string, name: string) => {
    Alert.alert(
      "Delete shopping item",
      `Are you sure you want to delete "${name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => dispatch(deleteShoppingItem(id)),
        },
      ]
    );
  };

  if (!category) {
    return (
      <View style={styles.notFoundContainer}>
        <Ionicons
          name="alert-circle-outline"
          size={55}
          color={colors.textSecondary}
        />

        <Text style={styles.notFoundTitle}>
          Category not found
        </Text>

        <Text style={styles.notFoundDescription}>
          This category may have been deleted.
        </Text>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>
            Go Back
          </Text>
        </Pressable>
      </View>
    );
  }

  const purchasedCount = items.filter(
    (item) => item.isPurchased
  ).length;

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Pressable
          style={styles.backLink}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={21}
            color={colors.primary}
          />
          <Text style={styles.backLinkText}>
            Back to categories
          </Text>
        </Pressable>

        <Header
          title={category.name}
          subtitle="Manage your shopping items."
        />

        <View style={styles.progressContainer}>
          <View>
            <Text style={styles.progressTitle}>
              Shopping Progress
            </Text>

            <Text style={styles.progressDescription}>
              {purchasedCount} of {items.length} items purchased
            </Text>
          </View>

          <Text style={styles.progressPercentage}>
            {items.length === 0
              ? "0%"
              : `${Math.round(
                  (purchasedCount / items.length) * 100
                )}%`}
          </Text>
        </View>

        <View style={styles.progressBarBackground}>
          <View
            style={[
              styles.progressBarFill,
              {
                width:
                  items.length === 0
                    ? "0%"
                    : `${(purchasedCount / items.length) * 100}%`,
              },
            ]}
          />
        </View>

        <View style={styles.itemsHeading}>
          <Text style={styles.sectionTitle}>
            Shopping Items
          </Text>

          <Text style={styles.itemCount}>
            {items.length} {items.length === 1 ? "item" : "items"}
          </Text>
        </View>

        {items.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="cart-outline"
              size={55}
              color={colors.textSecondary}
            />

            <Text style={styles.emptyTitle}>
              No shopping items yet
            </Text>

            <Text style={styles.emptyDescription}>
              Add your first item to this category.
            </Text>
          </View>
        ) : (
          <View style={styles.itemList}>
            {items.map((item) => (
              <ShoppingItemCard
                key={item.id}
                item={item}
                onTogglePurchased={() =>
                  dispatch(togglePurchased(item.id))
                }
                onEdit={() =>
                  handleEditItem(
                    item.id,
                    item.name,
                    item.quantity
                  )
                }
                onDelete={() =>
                  handleDeleteItem(item.id, item.name)
                }
              />
            ))}
          </View>
        )}
      </ScrollView>

      <Pressable
        style={styles.addButton}
        onPress={handleAddItem}
      >
        <Ionicons name="add" size={27} color={colors.white} />
        <Text style={styles.addButtonText}>
          Add Shopping Item
        </Text>
      </Pressable>

      <AddItemModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingItem(null);
        }}
        onSave={handleSaveItem}
        initialName={editingItem?.name ?? ""}
        initialQuantity={editingItem?.quantity ?? 1}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    padding: 20,
    paddingTop: 45,
    paddingBottom: 110,
  },

  backLink: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  backLinkText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 7,
  },

  progressContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 12,
  },

  progressTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.black,
  },

  progressDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 5,
  },

  progressPercentage: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
  },

  progressBarBackground: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 28,
  },

  progressBarFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 10,
  },

  itemsHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.black,
  },

  itemCount: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  itemList: {
    marginTop: 3,
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 55,
    paddingHorizontal: 20,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.black,
    marginTop: 15,
  },

  emptyDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: "center",
  },

  addButton: {
    position: "absolute",
    bottom: 25,
    right: 20,
    left: 20,
    backgroundColor: colors.primary,
    borderRadius: 14,
    padding: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },

  addButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },

  notFoundContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  notFoundTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.black,
    marginTop: 15,
  },

  notFoundDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
  },

  backButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 22,
  },

  backButtonText: {
    color: colors.white,
    fontWeight: "600",
  },
});
