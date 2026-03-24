import {
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from "react-native";
import { theme } from "@/theme";
import { AppText } from "./AppText";

interface Props extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
}

export function AppInput({ label, error, containerStyle, style, ...props }: Props) {
  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <AppText variant="caption" weight="semibold" color={theme.colors.textSecondary}>
          {label}
        </AppText>
      ) : null}

      <TextInput
        {...props}
        placeholderTextColor={theme.colors.textMuted}
        style={[styles.input, error ? styles.inputError : undefined, style]}
      />

      {error ? (
        <AppText variant="small" color={theme.colors.error}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.sm,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.md,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.lg,
    color: theme.colors.textPrimary,
    fontSize: 16,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
});
