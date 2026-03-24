import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, View } from "react-native";
import { z } from "zod";
import { AppButton } from "@/components/AppButton";
import { AppInput } from "@/components/AppInput";
import { AppScreen } from "@/components/AppScreen";
import { FormErrorBanner } from "@/components/FormErrorBanner";
import { LoadingState } from "@/components/LoadingState";
import { useStoreDetails } from "@/hooks/useStoreDetails";
import { useUpsertStore } from "@/hooks/useUpsertStore";
import { theme } from "@/theme";
import { getApiErrorMessage } from "@/utils/error";
import { showSuccessToast } from "@/utils/toast";

const storeSchema = z.object({
  name: z.string().min(1, "Informe o nome da loja."),
  address: z.string().min(1, "Informe o endereco da loja."),
});

type StoreFormValues = z.infer<typeof storeSchema>;

export default function StoreFormScreen() {
  const params = useLocalSearchParams<{ mode?: string; storeId?: string }>();
  const isEdit = params.mode === "edit" && Boolean(params.storeId);
  const storeQuery = useStoreDetails(params.storeId ?? "");
  const mutation = useUpsertStore({ storeId: isEdit ? params.storeId : undefined });
  const form = useForm<StoreFormValues>({
    defaultValues: {
      name: "",
      address: "",
    },
    resolver: zodResolver(storeSchema),
  });

  useEffect(() => {
    if (storeQuery.data) {
      form.reset({
        name: storeQuery.data.name,
        address: storeQuery.data.address,
      });
    }
  }, [form, storeQuery.data]);

  const submit = form.handleSubmit(async (values) => {
    try {
      const store = await mutation.mutateAsync(values);
      showSuccessToast(isEdit ? "Loja atualizada." : "Loja criada com sucesso.");
      router.replace((isEdit ? `/stores/${store.id}` : "/stores") as Href);
    } catch (error) {
      form.setError("root", { message: getApiErrorMessage(error) });
    }
  });

  if (isEdit && storeQuery.isLoading) {
    return (
      <AppScreen canGoBack scroll={false} title="Editar loja">
        <LoadingState message="Carregando dados da loja..." />
      </AppScreen>
    );
  }

  return (
    <AppScreen
      canGoBack
      scroll={false}
      subtitle={isEdit ? "Atualize os dados da loja selecionada." : "Cadastre uma nova loja."}
      title={isEdit ? "Editar loja" : "Nova loja"}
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
              placeholder="Loja Norte"
              value={field.value}
            />
          )}
        />

        <Controller
          control={form.control}
          name="address"
          render={({ field, fieldState }) => (
            <AppInput
              error={fieldState.error?.message}
              label="Endereco"
              onBlur={field.onBlur}
              onChangeText={field.onChange}
              placeholder="Rua A, 123"
              value={field.value}
            />
          )}
        />

        <AppButton loading={mutation.isPending} onPress={submit} title="Salvar loja" />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: theme.spacing.lg,
  },
});
