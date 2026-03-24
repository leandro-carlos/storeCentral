import {
  Text as RNText,
  StyleSheet,
  type StyleProp,
  type TextProps,
  type TextStyle,
} from "react-native";
import { theme } from "@/theme";

type Variant = "title" | "subtitle" | "body" | "caption" | "small";
type Weight = "regular" | "medium" | "semibold" | "bold";

interface Props extends TextProps {
  variant?: Variant;
  weight?: Weight;
  color?: string;
  style?: StyleProp<TextStyle>;
}

export function AppText({
  variant = "body",
  weight = "regular",
  color = theme.colors.textPrimary,
  style,
  ...props
}: Props) {
  return (
    <RNText
      {...props}
      style={[styles.base, variantStyles[variant], weightStyles[weight], { color }, style]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    color: theme.colors.textPrimary,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
  },
  subtitle: {
    fontSize: 20,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
  },
  small: {
    fontSize: 12,
    lineHeight: 16,
  },
  regular: {
    fontWeight: "400",
  },
  medium: {
    fontWeight: "500",
  },
  semibold: {
    fontWeight: "600",
  },
  bold: {
    fontWeight: "700",
  },
});

const variantStyles: Record<Variant, TextStyle> = {
  title: styles.title,
  subtitle: styles.subtitle,
  body: styles.body,
  caption: styles.caption,
  small: styles.small,
};

const weightStyles: Record<Weight, TextStyle> = {
  regular: styles.regular,
  medium: styles.medium,
  semibold: styles.semibold,
  bold: styles.bold,
};
