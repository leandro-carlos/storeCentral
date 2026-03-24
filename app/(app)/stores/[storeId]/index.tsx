import { router, useLocalSearchParams, type Href } from "expo-router";
import { PencilSimple } from "phosphor-react-native";
import { StyleSheet, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { HeaderIconButton } from "@/components/AppHeader";
import { AppScreen } from "@/components/AppScreen";
import { AppText } from "@/components/AppText";
import { showConfirmDialog } from "@/components/ConfirmDialog";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { useDeleteStore } from "@/hooks/useDeleteStore";
import { useStoreDetails } from "@/hooks/useStoreDetails";
import { theme } from "@/theme";
import { showErrorToast, showSuccessToast } from "@/utils/toast";

export default function StoreDetailScreen() {
  const { storeId } = useLocalSearchParams<{ storeId: string }>();
  const storeQuery = useStoreDetails(storeId);
  const deleteStore = useDeleteStore();

  if (storeQuery.isLoading) {
    return (
      <AppScreen canGoBack scroll={false} title="Detalhe da loja">
        <LoadingState message="Carregando loja..." />
      </AppScreen>
    );
  }

  if (storeQuery.isError || !storeQuery.data) {
    return (
      <AppScreen canGoBack scroll={false} title="Detalhe da loja">
        <ErrorState
          message="Nao foi possivel carregar a loja solicitada."
          onRetry={() => storeQuery.refetch()}
        />
      </AppScreen>
    );
  }

  const store = storeQuery.data;

  return (
    <AppScreen
      canGoBack
      title={store.name}
      subtitle="Resumo da loja e acesso rapido aos produtos."
      rightAction={
        <HeaderIconButton
          accessibilityLabel="Editar loja"
          icon={<PencilSimple color={theme.colors.primary} size={18} weight="bold" />}
          onPress={() => router.push(`/stores/form?mode=edit&storeId=${store.id}` as Href)}
        />
      }
    >
      <AppCard style={styles.summaryCard}>
        <AppText weight="semibold">Endereco</AppText>
        <AppText color={theme.colors.textSecondary}>{store.address}</AppText>
        <AppText weight="semibold">Produtos cadastrados</AppText>
        <AppText color={theme.colors.primary} weight="bold">
          {store.productsCount}
        </AppText>
      </AppCard>

      {store.productsCount === 0 ? (
        <EmptyState
          actionLabel="Cadastrar produto"
          description="Essa loja ainda nao possui produtos vinculados."
          onAction={() => router.push(`/stores/${store.id}/products/form` as Href)}
          title="Nenhum produto encontrado"
        />
      ) : null}

      <View style={styles.actions}>
        <AppButton
          onPress={() => router.push(`/stores/${store.id}/products` as Href)}
          title="Ver produtos"
        />
        <AppButton
          onPress={() =>
            showConfirmDialog({
              title: "Excluir loja",
              description: "Essa acao remove a loja selecionada.",
              confirmLabel: "Excluir",
              onConfirm: async () => {
                try {
                  await deleteStore.mutateAsync(store.id);
                  showSuccessToast("Loja removida.");
                  router.replace("/stores");
                } catch {
                  showErrorToast("Nao foi possivel excluir a loja.");
                }
              },
            })
          }
          title="Excluir loja"
          variant="danger"
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  summaryCard: {
    gap: theme.spacing.sm,
  },
  actions: {
    gap: theme.spacing.md,
  },
});
