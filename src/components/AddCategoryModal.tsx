
import { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import colors from "../constants/colors";

interface AddCategoryModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  initialName?: string;
}

export default function AddCategoryModal({
  visible,
  onClose,
  onSave,
  initialName = "",
}: AddCategoryModalProps) {
  const [name, setName] = useState(initialName);

  useEffect(() => {
    if (visible) {
      setName(initialName);
    }
  }, [visible, initialName]);

  const handleSave = () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      Alert.alert("Missing category", "Please enter a category name.");
      return;
    }

    onSave(trimmedName);
    setName("");
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>
            {initialName ? "Edit Category" : "Add Category"}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="e.g. Groceries"
            placeholderTextColor={colors.textSecondary}
            value={name}
            onChangeText={setName}
            autoCapitalize="sentences"
          />

          <View style={styles.buttons}>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>

            <Pressable style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveText}>Save</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modal: {
    width: "100%",
    backgroundColor: colors.white,
    padding: 22,
    borderRadius: 18,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.black,
    marginBottom: 18,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 13,
    fontSize: 16,
    color: colors.black,
    marginBottom: 20,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  cancelButton: {
    padding: 12,
    borderRadius: 9,
    backgroundColor: colors.background,
  },
  cancelText: {
    color: colors.textSecondary,
    fontWeight: "600",
  },
  saveButton: {
    padding: 12,
    borderRadius: 9,
    backgroundColor: colors.primary,
  },
  saveText: {
    color: colors.white,
    fontWeight: "600",
  },
});
