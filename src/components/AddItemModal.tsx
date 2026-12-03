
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

interface AddItemModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (name: string, quantity: number) => void;
  initialName?: string;
  initialQuantity?: number;
}

export default function AddItemModal({
  visible,
  onClose,
  onSave,
  initialName = "",
  initialQuantity = 1,
}: AddItemModalProps) {
  const [name, setName] = useState(initialName);
  const [quantity, setQuantity] = useState(String(initialQuantity));

  useEffect(() => {
    if (visible) {
      setName(initialName);
      setQuantity(String(initialQuantity));
    }
  }, [visible, initialName, initialQuantity]);

  const handleSave = () => {
    const trimmedName = name.trim();
    const parsedQuantity = Number(quantity);

    if (!trimmedName) {
      Alert.alert("Missing item name", "Please enter an item name.");
      return;
    }

    if (
      !quantity.trim() ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity <= 0
    ) {
      Alert.alert(
        "Invalid quantity",
        "Please enter a whole number greater than zero."
      );
      return;
    }

    onSave(trimmedName, parsedQuantity);
    setName("");
    setQuantity("1");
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
            {initialName ? "Edit Shopping Item" : "Add Shopping Item"}
          </Text>

          <Text style={styles.label}>Item name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Milk"
            placeholderTextColor={colors.textSecondary}
            value={name}
            onChangeText={setName}
            autoCapitalize="sentences"
          />

          <Text style={styles.label}>Quantity</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter quantity"
            placeholderTextColor={colors.textSecondary}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"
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
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.black,
    marginBottom: 7,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 13,
    fontSize: 16,
    color: colors.black,
    marginBottom: 17,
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
