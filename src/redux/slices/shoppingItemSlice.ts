
import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import { ShoppingItem } from "../../types/ShoppingItem";
import { deleteCategory } from "./shoppingCategorySlice";

interface ShoppingItemState {
    items: ShoppingItem[];
}

const initialState: ShoppingItemState = {
    items: [],
};

const shoppingItemSlice = createSlice({
    name: "shoppingItems",
    initialState,

    reducers: {
        setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
            state.items = action.payload;
        },
        // Add a shopping item
        addShoppingItem: {
            reducer: (
                state,
                action: PayloadAction<ShoppingItem>
            ) => {
                state.items.push(action.payload);
            },

            prepare: (
                categoryId: string,
                name: string,
                quantity: number
            ) => ({
                payload: {
                    id: nanoid(),
                    categoryId,
                    name,
                    quantity,
                    isPurchased: false,
                },
            }),
        },

        // Edit a shopping item
        editShoppingItem: (
            state,
            action: PayloadAction<{
                id: string;
                name: string;
                quantity: number;
            }>
        ) => {
            const item = state.items.find(
                (item) => item.id === action.payload.id
            );

            if (item) {
                item.name = action.payload.name;
                item.quantity = action.payload.quantity;
            }
        },

        // Delete a shopping item
        deleteShoppingItem: (
            state,
            action: PayloadAction<string>
        ) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload
            );
        },

        // Mark an item as purchased
        togglePurchased: (
            state,
            action: PayloadAction<string>
        ) => {
            const item = state.items.find(
                (item) => item.id === action.payload
            );

            if (item) {
                item.isPurchased = !item.isPurchased;
            }
        },
    },

    // Automatically delete items when their category is deleted
    extraReducers: (builder) => {
        builder.addCase(deleteCategory, (state, action) => {
            state.items = state.items.filter(
                (item) => item.categoryId !== action.payload
            );
        });
    },
});


export const {
    addShoppingItem,
    editShoppingItem,
    deleteShoppingItem,
    togglePurchased,
    setItems,
} = shoppingItemSlice.actions;

export default shoppingItemSlice.reducer;
