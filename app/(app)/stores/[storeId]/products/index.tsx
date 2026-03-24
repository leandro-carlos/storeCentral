import { router, useLocalSearchParams, type Href } from "expo-router";
import { useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { showConfirmDialog } from "@/components/ConfirmDialog";
import { AppInput } from "@/components/AppInput";
import { AppScreen } from "@/components/AppScreen";
import { CurrencyInput } from "@/components/CurrencyInput";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import { LoadingState } from "@/components/LoadingState";
import { PaginationControls } from "@/components/PaginationControls";
import { ProductCard } from "@/components/ProductCard";
import { useDeleteProduct } from "@/hooks/useDeleteProduct";
import { useProductsList } from "@/hooks/useProductsList";
import { useStoreDetails } from "@/hooks/useStoreDetails";
import { theme } from "@/theme";
import { parseCurrencyInputToCents } from "@/utils/currency";
import { showErrorToast, showSuccessToast } from "@/utils/toast";

export default function ProductsListScreen() {
  const { storeId } = useLocalSearchParams<{ storeId: string }>();
  const storeQuery = useStoreDetails(storeId);
  const deleteProduct = useDeleteProduct(storeId);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const params = useMemo(
    () => ({
      page,
      limit: 10,
      search,
      category,
      minPrice: minPrice ? parseCurrencyInputToCents(minPrice) : undefined,
      maxPrice: maxPrice ? parseCurrencyInputToCents(maxPrice) : undefined,
    }),
    [category, maxPrice, minPrice, page, search],
  );

  const productsQuery = useProductsList(storeId, params);

  return (
    <AppScreen
      canGoBack
      subtitle={storeQuery.data ? `Produtos vinculados a ${storeQuery.data.name}` : undefined}
      title="Produtos"
    >
      <View style={styles.filters}>
        <AppInput
          label="Buscar por nome"
          onChangeText={(value) => {
            setPage(1);
            setSearch(value);
          }}
          placeholder="Produto X"
          value={search}
        />
        <AppInput
          label="Categoria"
          onChangeText={(value) => {
            setPage(1);
            setCategory(value);
          }}
          placeholder="Eletronicos"
          value={category}
        />
        <View style={styles.priceRow}>
          <View style={styles.flex}>
            <CurrencyInput
              error={undefined}
              label="Preco minimo"
              onChangeValue={(value) => {
                setPage(1);
                setMinPrice(value);
              }}
              value={minPrice}
            />
          </View>
          <View style={styles.flex}>
            <CurrencyInput
              error={undefined}
              label="Preco maximo"
              onChangeValue={(value) => {
                setPage(1);
                setMaxPrice(value);
              }}
              value={maxPrice}
            />
          </View>
        </View>
      </View>

      <AppButton
        onPress={() => router.push(`/stores/${storeId}/products/form` as Href)}
        title="Novo produto"
      />

      {productsQuery.isLoading ? <LoadingState message="Buscando produtos..." /> : null}

      {productsQuery.isError ? (
        <ErrorState
          message="Nao foi possivel carregar os produtos da loja."
          onRetry={() => productsQuery.refetch()}
        />
      ) : null}

      {productsQuery.isSuccess && productsQuery.data.items.length === 0 ? (
        <EmptyState
          actionLabel="Cadastrar produto"
          description="Nenhum produto encontrado com os filtros aplicados."
          onAction={() => router.push(`/stores/${storeId}/products/form` as Href)}
          title="Lista vazia"
        />
      ) : null}

      {productsQuery.isSuccess && productsQuery.data.items.length > 0 ? (
        <View style={styles.cards}>
          {productsQuery.data.items.map((product) => (
            <View key={product.id} style={styles.productRow}>
              <ProductCard
                onPress={() =>
                  router.push(
                    `/stores/${storeId}/products/form?mode=edit&productId=${product.id}` as Href,
                  )
                }
                product={product}
              />
              <AppButton
                onPress={() =>
                  showConfirmDialog({
                    title: "Excluir produto",
                    description: "Esse produto sera removido da loja selecionada.",
                    confirmLabel: "Excluir",
                    onConfirm: async () => {
                      try {
                        await deleteProduct.mutateAsync(product.id);
                        showSuccessToast("Produto removido.");
                      } catch {
                        showErrorToast("Nao foi possivel excluir o produto.");
                      }
                    },
                  })
                }
                title="Excluir"
                variant="ghost"
              />
            </View>
          ))}
          <PaginationControls
            onNext={() => setPage((value) => value + 1)}
            onPrev={() => setPage((value) => Math.max(1, value - 1))}
            page={productsQuery.data.meta.page}
            totalPages={productsQuery.data.meta.totalPages}
          />
        </View>
      ) : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  filters: {
    gap: theme.spacing.md,
  },
  priceRow: {
    flexDirection: "row",
    gap: theme.spacing.md,
  },
  flex: {
    flex: 1,
  },
  cards: {
    gap: theme.spacing.md,
  },
  productRow: {
    gap: theme.spacing.sm,
  },
});
