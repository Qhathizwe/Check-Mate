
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
import { useRouter } from "expo-router";

import Header from "../../components/Header";
import CategoryCard from "../../components/CategoryCard";
import AddCategoryModal from "../../components/AddCategoryModal";

import colors from "../../constants/colors";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";

import {
  addCategory,
  editCategory,
  deleteCategory,
} from "../../redux/slices/shoppingCategorySlice";

export default function HomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const categories = useAppSelector(
    (state) => state.shoppingCategory.categories
  );

  const items = useAppSelector(
    (state) => state.shoppingItem.items
  );

  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<{
    id: string;
    name: string;
  } | null>(null);

  const handleAddCategory = () => {
    setEditingCategory(null);
    setModalVisible(true);
  };

  const handleEditCategory = (id: string, name: string) => {
    setEditingCategory({ id, name });
    setModalVisible(true);
  };

  const handleSaveCategory = (name: string) => {
    if (editingCategory) {
      dispatch(
        editCategory({
          id: editingCategory.id,
          name,
        })
      );
    } else {
      dispatch(addCategory(name));
    }

    setModalVisible(false);
    setEditingCategory(null);
  };

  const handleDeleteCategory = (id: string, name: string) => {
    Alert.alert(
      "Delete category",
      `Are you sure you want to delete "${name}" and all its items?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => dispatch(deleteCategory(id)),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Header />

        <View style={styles.headingRow}>
          <View>
            <Text style={styles.heading}>My Categories</Text>
            <Text style={styles.description}>
              Organise your shopping lists.
            </Text>
          </View>

          <Text style={styles.categoryCount}>
            {categories.length}{" "}
            {categories.length === 1 ? "category" : "categories"}
          </Text>
        </View>

        {categories.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="folder-open-outline"
              size={55}
              color={colors.textSecondary}
            />

            <Text style={styles.emptyTitle}>
              No categories yet
            </Text>

            <Text style={styles.emptyDescription}>
              Create your first category to start organising your shopping.
            </Text>
          </View>
        ) : (
          <View style={styles.categoryList}>
            {categories.map((category) => {
              const itemCount = items.filter(
                (item) => item.categoryId === category.id
              ).length;

              return (
                <CategoryCard
                  key={category.id}
                  name={category.name}
                  itemCount={itemCount}
                  onPress={() =>
                    router.push({
                      pathname: "/category/[id]",
                      params: { id: category.id },
                    })
                  }
                  onEdit={() =>
                    handleEditCategory(category.id, category.name)
                  }
                  onDelete={() =>
                    handleDeleteCategory(category.id, category.name)
                  }
                />
              );
            })}
          </View>
        )}
      </ScrollView>

      <Pressable
        style={styles.addButton}
        onPress={handleAddCategory}
      >
        <Ionicons name="add" size={27} color={colors.white} />
        <Text style={styles.addButtonText}>Add Category</Text>
      </Pressable>

      <AddCategoryModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingCategory(null);
        }}
        onSave={handleSaveCategory}
        initialName={editingCategory?.name ?? ""}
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
    paddingTop: 55,
    paddingBottom: 110,
  },

  headingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  heading: {
    fontSize: 21,
    fontWeight: "bold",
    color: colors.black,
  },

  description: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 5,
  },

  categoryCount: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "600",
  },

  categoryList: {
    marginTop: 5,
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 65,
    paddingHorizontal: 25,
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
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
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
});
