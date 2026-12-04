
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../constants/colors";

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export default function Header({
  title = "Check-Mate",
  subtitle = "Your shopping, organised.",
}: HeaderProps) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <View style={styles.iconContainer}>
        <Ionicons
          name="cart-outline"
          size={26}
          color={colors.primary}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: colors.primaryDark,
    fontFamily: "Futura",
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 4,
  },
  iconContainer: {
    backgroundColor: colors.lightGreen,
    padding: 12,
    borderRadius: 14,
  },
});
