<img src="https://socialify.git.ci/Qhathizwe/Check-Mate/image?language=1&name=1&owner=1&stargazers=1&theme=Auto" alt="Check-Mate" width="640" height="320" />

# Check-Mate 🛒

**A React Native Shopping List Application**

**Author:** Scelo Mike Phoswa  
**GitHub Repository:** https://github.com/Qhathizwe/Check-Mate

---

## 1. Project Overview

Check-Mate is a mobile shopping list application developed using React Native and Expo with TypeScript.

The application is designed to help users organise their shopping by creating categories and managing shopping items within each category. Users can keep track of what they need to buy, update quantities, and mark items as purchased.

The project demonstrates the use of component-based development, Redux state management, TypeScript, and local data storage.

## 2. Project Objectives

The main objectives of Check-Mate are to:

- Provide a simple and user-friendly shopping list interface.
- Allow users to create and manage shopping categories.
- Allow users to add, edit, and delete shopping items.
- Allow users to specify item quantities.
- Allow users to mark items as purchased.
- Manage application data using Redux.
- Support saving and retrieving shopping data locally.

## 3. Main Features

- **Category management:** Create, edit, and delete shopping categories.
- **Shopping item management:** Add, edit, and delete items within categories.
- **Quantity management:** Specify the quantity required for each shopping item.
- **Purchase tracking:** Mark items as purchased or not purchased.
- **Organised shopping:** Keep shopping items grouped under their relevant categories.
- **Input validation:** Prevent empty item names and invalid quantities.
- **State management:** Use Redux Toolkit to manage application state.
- **Local storage:** AsyncStorage is included for local data persistence integration.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and project tooling |
| TypeScript | Type-safe application code |
| Redux Toolkit | Application state management |
| React Redux | Connecting components to Redux |
| Expo Router | Application navigation |
| AsyncStorage | Local data persistence |
| Expo Vector Icons | Application icons |

## 5. Project Structure

```text
Check-Mate/
│
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   └── category/
│       └── [id].tsx
│
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── CategoryCard.tsx
│   │   ├── ShoppingItemCard.tsx
│   │   ├── AddCategoryModal.tsx
│   │   └── AddItemModal.tsx
│   │
│   ├── constants/
│   │   └── colors.ts
│   │
│   ├── hooks/
│   │   └── reduxHooks.ts
│   │
│   ├── pages/
│   │   └── screens/
│   │       ├── HomeScreen.tsx
│   │       └── CategoryScreen.tsx
│   │
│   ├── redux/
│   │   ├── shoppingCategorySlice.ts
│   │   ├── shoppingItemSlice.ts
│   │   └── store.ts
│   │
│   └── types/
│       ├── ShoppingCategory.ts
│       └── ShoppingItem.ts
│
├── assets/
├── package.json
├── app.json
└── README.md
```

## 6. Application State Management

Check-Mate uses Redux Toolkit to organise and manage application data.

The Redux store contains two main slices:

**Shopping Category Slice (`shoppingCategorySlice.ts`)**

Responsible for:
- Adding categories.
- Editing category names.
- Deleting categories.

**Shopping Item Slice (`shoppingItemSlice.ts`)**

Responsible for:
- Adding shopping items.
- Editing shopping items.
- Deleting shopping items.
- Toggling the purchased status of items.
- Removing items belonging to a deleted category.

The application uses typed Redux hooks to make accessing and updating the store easier and safer with TypeScript.

## 7. Installation and Setup

### Requirements

Before running the project, ensure that you have installed:

- Node.js
- npm
- Visual Studio Code (recommended)
- Expo Go on an Android or iOS device, or an Android emulator

### Clone the repository

```bash
git clone https://github.com/Qhathizwe/Check-Mate.git
```

### Open the project directory

```bash
cd Check-Mate
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npx expo start
```

Scan the QR code using Expo Go, or open the project using an available emulator.

## 8. How to Use the Application

1. Open Check-Mate.
2. Create a shopping category.
3. Open a category to view its shopping items.
4. Add a shopping item and specify its quantity.
5. Edit or delete items when necessary.
6. Mark items as purchased when they have been bought.
7. Create additional categories to organise different shopping lists.

## 9. Data Persistence

AsyncStorage is included in the project dependencies for local data storage.

It is intended to allow shopping categories and items to remain available when the application is closed and reopened. The persistence functionality will be connected and verified as part of the remaining development work.

## 10. Validation and Testing

The application includes input validation requirements for category names, shopping item names, and quantities.

Redux actions and reducers will also be tested to verify that application state updates correctly when categories and shopping items are added, edited, deleted, or marked as purchased.

## 11. Future Improvements

Possible improvements include:

- Completing and verifying local data persistence.
- Adding automated tests for Redux reducers and application functionality.
- Improving accessibility and user feedback.
- Adding additional shopping list organisation features.

## 12. Author

**Scelo Mike Phoswa**

GitHub: https://github.com/Qhathizwe

Project: https://github.com/Qhathizwe/Check-Mate

---

*Check-Mate — Making shopping lists easier to organise and manage.*
