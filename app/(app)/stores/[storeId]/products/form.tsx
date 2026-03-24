import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { z } from "zod";
import { AppButton } from "@/components/AppButton";
import { AppInput } from "@/components/AppInput";
import { AppScreen } from "@/components/AppScreen";
import { CurrencyInput } from "@/components/CurrencyInput";
import { FormErrorBanner } from "@/components/FormErrorBanner";
import { LoadingState } from "@/components/LoadingState";
import { useProductDetails } from "@/hooks/useProductDetails";
import { useUpsertProduct } from "@/hooks/useUpsertProduct";
import { theme } from "@/theme";
import { parseCurrencyInputToCents } from "@/utils/currency";
import { getApiErrorMessage } from "@/utils/error";
import { showSuccessToast } from "@/utils/toast";

const productSchema = z.object({
  name: z.string().min(1, "Informe o nome do produto."),
  category: z.string().min(1, "Informe a categoria."),
  price: z.string().min(1, "Informe o preco."),
});

type ProductFormValues = z.infer<typeof productSchema>;

export default function ProductFormScreen() {
  const params = useLocalSearchParams<{
    mode?: string;
    storeId: string;
    productId?: string;
  }>();
  const isEdit = params.mode === "edit" && Boolean(params.productId);
  const productQuery = useProductDetails(params.storeId, params.productId ?? "");
  const mutation = useUpsertProduct({
    storeId: params.storeId,
    productId: isEdit ? params.productId : undefined,
  });
  const [priceValue, setPriceValue] = useState("");
  const form = useForm<ProductFormValues>({
    defaultValues: {
      name: "",
      category: "",
      price: "",
    },
    resolver: zodResolver(productSchema),
  });

  useEffect(() => {
    if (productQuery.data) {
      const centsAsDigits = String(productQuery.data.priceInCents);
      setPriceValue(centsAsDigits);
      form.reset({
        name: productQuery.data.name,
        category: productQuery.data.category,
        price: centsAsDigits,
      });
    }
  }, [form, productQuery.data]);

  const submit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync({
        name: values.name,
        category: values.category,
        priceInCents: parseCurrencyInputToCents(values.price),
      });
      showSuccessToast(isEdit ? "Produto atualizado." : "Produto criado com sucesso.");
      router.replace(`/stores/${params.storeId}/products` as Href);
    } catch (error) {
      form.setError("root", { message: getApiErrorMessage(error) });
    }
  });

  if (isEdit && productQuery.isLoading) {
    return (
      <AppScreen canGoBack scroll={false} title="Editar produto">
        <LoadingState message="Carregando produto..." />
      </AppScreen>
    );
  }

  return (
    <AppScreen
      canGoBack
      scroll={false}
      subtitle={isEdit ? "Atualize os dados do produto." : "Cadastre um novo produto."}
      title={isEdit ? "Editar produto" : "Novo produto"}
    >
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
              placeholder="Produto X"
              value={field.value}
            />
          )}
        />

        <Controller
          control={form.control}
          name="category"
          render={({ field, fieldState }) => (
            <AppInput
              error={fieldState.error?.message}
              label="Categoria"
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              placeholder="Eletronicos"
              value={field.value}
            />
          )}
        />

        <Controller
          control={form.control}
          name="price"
          render={({ field, fieldState }) => (
            <CurrencyInput
              error={fieldState.error?.message}
              label="Preco"
              onChangeValue={(value) => {
                setPriceValue(value);
                field.onChange(value);
              }}
              value={priceValue}
            />
          )}
        />

        <AppButton loading={mutation.isPending} onPress={submit} title="Salvar produto" />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: theme.spacing.lg,
  },
});
