
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Provider } from "react-redux";
import { Stack } from "expo-router";

import { store } from "../src/redux/store";
import {
  setCategories,
} from "../src/redux/slices/shoppingCategorySlice";
import { setItems } from "../src/redux/slices/shoppingItemSlice";
import colors from "../src/constants/colors";

const STORAGE_KEY = "CHECK_MATE_DATA";

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedData = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedData) {
          const parsedData = JSON.parse(savedData);

          store.dispatch(
            setCategories(
              Array.isArray(parsedData.categories)
                ? parsedData.categories
                : []
            )
          );

          store.dispatch(
            setItems(
              Array.isArray(parsedData.items)
                ? parsedData.items
                : []
            )
          );
        }
      } catch (error) {
        console.error("Error loading shopping data:", error);
      }

      setIsReady(true);
    };

    loadData();
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();

      const dataToSave = {
        categories: state.shoppingCategory.categories,
        items: state.shoppingItem.items,
      };

      AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(dataToSave)
      ).catch((error) => {
        console.error("Error saving shopping data:", error);
      });
    });

    return unsubscribe;
  }, [isReady]);

  if (!isReady) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <Stack screenOptions={{ headerShown: false }} />
    </Provider>
  );
}
