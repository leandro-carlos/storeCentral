import { Link } from "expo-router";
import { Controller } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppInput } from "@/components/AppInput";
import { AppScreen } from "@/components/AppScreen";
import { AppText } from "@/components/AppText";
import { FormErrorBanner } from "@/components/FormErrorBanner";
import { useRegisterForm } from "@/hooks/useRegisterForm";
import { theme } from "@/theme";

export default function RegisterScreen() {
  const { form, submit, isSubmitting } = useRegisterForm();

  return (
    <AppScreen canGoBack scroll={false} style={styles.container} title="Criar conta">
      <AppText color={theme.colors.textSecondary}>
        Cadastre-se para acessar o fluxo autenticado de lojas e produtos.
      </AppText>

      <View style={styles.form}>
        <FormErrorBanner message={form.formState.errors.root?.message} />

        <Controller
          control={form.control}
          name="name"
          render={({ field, fieldState }) => (
            <AppInput
              error={fieldState.error?.message}
              label="Nome"
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              placeholder="Joao Silva"
              value={field.value}
            />
          )}
        />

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
              placeholder="Senha@123"
              secureTextEntry
              value={field.value}
            />
          )}
        />

        <AppButton loading={isSubmitting} onPress={submit} title="Cadastrar" />

        <Link href="/login" style={styles.link}>
          Ja tenho conta
        </Link>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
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
});
