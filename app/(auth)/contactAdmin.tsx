import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";
import { AppCard } from "@/components/AppCard";
import { AppScreen } from "@/components/AppScreen";
import { AppText } from "@/components/AppText";
import { theme } from "@/theme";

export default function ContactAdminScreen() {
  return (
    <AppScreen canGoBack title="Suporte de acesso">
      <AppCard style={styles.card}>
        <AppText variant="subtitle" weight="bold">
          Problemas com autenticacao
        </AppText>
        <AppText color={theme.colors.textSecondary}>
          Caso seu cadastro ainda nao esteja liberado ou voce precise recuperar acesso,
          valide se a API esta disponivel e contate o administrador responsavel pelo desafio.
        </AppText>
      </AppCard>

      <View style={styles.links}>
        <Link href="/login" style={styles.link}>
          Voltar para login
        </Link>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.md,
  },
  links: {
    gap: theme.spacing.md,
  },
  link: {
    color: theme.colors.primary,
    fontSize: 16,
    fontWeight: "600",
  },
});
