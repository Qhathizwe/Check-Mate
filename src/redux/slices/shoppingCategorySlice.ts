
import { createSlice, PayloadAction, nanoid } from "@reduxjs/toolkit";
import { ShoppingCategory } from "../../types/ShoppingCategory";

interface CategoryState {
    categories: ShoppingCategory[];
}

const initialState: CategoryState = {
    categories: [],
};

const shoppingCategorySlice = createSlice({
    name: "shoppingCategories",
    initialState,

    reducers: {
        setCategories: (state, action: PayloadAction<ShoppingCategory[]>) => {
            state.categories = action.payload;
        },
        // Create a new category
        addCategory: {
            reducer: (
                state,
                action: PayloadAction<ShoppingCategory>
            ) => {
                state.categories.push(action.payload);
            },

            prepare: (name: string) => ({
                payload: {
                    id: nanoid(),
                    name,
                },
            }),
        },

        // Rename an existing category
        editCategory: (
            state,
            action: PayloadAction<{ id: string; name: string }>
        ) => {
            const category = state.categories.find(
                (category) => category.id === action.payload.id
            );

            if (category) {
                category.name = action.payload.name;
            }
        },

        // Delete a category
        deleteCategory: (state, action: PayloadAction<string>) => {
            state.categories = state.categories.filter(
                (category) => category.id !== action.payload
            );
        },
    },
});


export const {
    addCategory,
    editCategory,
    deleteCategory,
    setCategories,
} = shoppingCategorySlice.actions;

export default shoppingCategorySlice.reducer;
