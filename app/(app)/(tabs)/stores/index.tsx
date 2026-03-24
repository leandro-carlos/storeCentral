import { router, type Href } from "expo-router";
import { FunnelSimple, FunnelSimpleIcon } from "phosphor-react-native";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { HeaderIconButton } from "@/components/AppHeader";
import { AppInput } from "@/components/AppInput";
import { AppScreen } from "@/components/AppScreen";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { PaginationControls } from "@/components/PaginationControls";
import { StoreCard } from "@/components/StoreCard";
import { useAuthSession } from "@/hooks/useAuthSession";
import { useStoresList } from "@/hooks/useStoresList";
import { theme } from "@/theme";

export default function StoresListScreen() {
  const { user, logout } = useAuthSession();
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [address, setAddress] = useState("");

  const params = useMemo(
    () => ({
      page,
      limit: 10,
      search,
      address,
    }),
    [address, page, search],
  );

  const storesQuery = useStoresList(params);

  return (
    <AppScreen
      scroll={false}
      title="Lojas"
      subtitle={user ? `Ola, ${user.name}` : "Gerencie suas lojas"}
      rightAction={
        <HeaderIconButton
          accessibilityLabel="Sair"
          onPress={() => void logout()}
        />
      }
    >
      <View style={styles.toolbar}>
        <AppButton
          onPress={() => router.push("/stores/form" as Href)}
          style={styles.flex}
          title="Nova loja"
        />
        <Pressable
          onPress={() => setShowFilters((value) => !value)}
          style={styles.filterButton}
        >
          <FunnelSimpleIcon
            color={theme.colors.primary}
            size={20}
            weight="bold"
          />
        </Pressable>
      </View>

      <View style={styles.filters}>
        <AppInput
          autoCapitalize="words"
          label="Buscar por nome"
          onChangeText={(value) => {
            setPage(1);
            setSearch(value);
          }}
          placeholder="Loja Norte"
          value={search}
        />

        {showFilters ? (
          <AppInput
            autoCapitalize="words"
            label="Filtrar por endereco"
            onChangeText={(value) => {
              setPage(1);
              setAddress(value);
            }}
            placeholder="Centro"
            value={address}
          />
        ) : null}
      </View>

      <View style={styles.listArea}>
        {storesQuery.isLoading ? (
          <LoadingState message="Buscando lojas..." />
        ) : null}

        {storesQuery.isError ? (
          <ErrorState
            message="Nao foi possivel carregar as lojas."
            onRetry={() => storesQuery.refetch()}
          />
        ) : null}

        {storesQuery.isSuccess && storesQuery.data.items.length === 0 ? (
          <EmptyState
            actionLabel="Cadastrar loja"
            description="Nenhuma loja encontrada com os filtros atuais."
            onAction={() => router.push("/stores/form" as Href)}
            title="Sua lista esta vazia"
          />
        ) : null}

        {storesQuery.isSuccess && storesQuery.data.items.length > 0 ? (
          <View style={styles.cards}>
            {storesQuery.data.items.map((store) => (
              <StoreCard
                key={store.id}
                onPress={() => router.push(`/stores/${store.id}` as Href)}
                store={store}
              />
            ))}
            <PaginationControls
              onNext={() => setPage((value) => value + 1)}
              onPrev={() => setPage((value) => Math.max(1, value - 1))}
              page={storesQuery.data.meta.page}
              totalPages={storesQuery.data.meta.totalPages}
            />
          </View>
        ) : null}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  toolbar: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },
  flex: {
    flex: 1,
  },
  filterButton: {
    width: 52,
    height: 52,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  filters: {
    gap: theme.spacing.md,
  },
  listArea: {
    flex: 1,
  },
  cards: {
    gap: theme.spacing.md,
  },
});
