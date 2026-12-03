import {configureStore} from '@reduxjs/toolkit';
import shoppingCategoryReducer from './slices/shoppingCategorySlice';
import shoppingItemReducer from './slices/shoppingItemSlice';

export const store = configureStore({
    reducer: {
        shoppingCategory: shoppingCategoryReducer,
        shoppingItem: shoppingItemReducer,

    }
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;