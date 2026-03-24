import { Alert } from "react-native";

interface Options {
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
}

export function showConfirmDialog({
  title,
  description,
  confirmLabel = "Confirmar",
  onConfirm,
}: Options) {
  Alert.alert(title, description, [
    { text: "Cancelar", style: "cancel" },
    { text: confirmLabel, style: "destructive", onPress: onConfirm },
  ]);
}
