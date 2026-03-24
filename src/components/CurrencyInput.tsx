import { AppInput } from "./AppInput";
import { formatCurrencyInput } from "@/utils/currency";

interface Props {
  label: string;
  value: string;
  onChangeValue: (rawValue: string) => void;
  error?: string;
}

export function CurrencyInput({ label, value, onChangeValue, error }: Props) {
  return (
    <AppInput
      label={label}
      keyboardType="numeric"
      value={formatCurrencyInput(value)}
      onChangeText={onChangeValue}
      error={error}
    />
  );
}
