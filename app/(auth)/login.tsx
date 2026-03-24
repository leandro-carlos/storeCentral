import { Link } from "expo-router";
import { Controller } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppInput } from "@/components/AppInput";
import { AppScreen } from "@/components/AppScreen";
import { AppText } from "@/components/AppText";
import { FormErrorBanner } from "@/components/FormErrorBanner";
import { useLoginForm } from "@/hooks/useLoginForm";
import { theme } from "@/theme";

export default function LoginScreen() {
  const { form, submit, isSubmitting } = useLoginForm();

  return (
    <AppScreen scroll={false} style={styles.container}>
      <View style={styles.hero}>
        <AppText variant="title" weight="bold">
          Store Central
        </AppText>
        <AppText color={theme.colors.textSecondary}>
          Entre para gerenciar lojas fisicas e seus produtos em um unico fluxo.
        </AppText>
      </View>

      <View style={styles.form}>
        <FormErrorBanner message={form.formState.errors.root?.message} />

        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <AppInput
              autoCapitalize="none"
              autoCorrect={false}
              error={fieldState.error?.message}
              keyboardType="email-address"
              label="E-mail"
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              placeholder="joao@email.com"
              value={field.value}
            />
          )}
        />

        <Controller
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <AppInput
              error={fieldState.error?.message}
              label="Senha"
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              placeholder="Sua senha"
              secureTextEntry
              value={field.value}
            />
          )}
        />

        <AppButton loading={isSubmitting} onPress={submit} title="Entrar" />

        <Link href="/register" style={styles.link}>
          Criar conta
        </Link>

        <Link href="/contactAdmin" style={styles.secondaryLink}>
          Preciso de ajuda com acesso
        </Link>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    gap: theme.spacing.xxl,
  },
  hero: {
    gap: theme.spacing.md,
  },
  form: {
    gap: theme.spacing.lg,
  },
  link: {
    textAlign: "center",
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryLink: {
    textAlign: "center",
    color: theme.colors.textSecondary,
    fontSize: 14,
    fontWeight: "500",
  },
});
