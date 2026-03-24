import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { authService } from "@/services/api/authService";
import { useAuthStore } from "@/store/authStore";
import { getApiErrorMessage } from "@/utils/error";
import { showSuccessToast } from "@/utils/toast";

const loginSchema = z.object({
  email: z.email("Informe um e-mail valido."),
  password: z.string().min(1, "Informe a senha."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function useLoginForm() {
  const setSession = useAuthStore((state) => state.setSession);
  const form = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const mutation = useMutation({
    mutationFn: async (values: LoginFormValues) => {
      const payload = await authService.login(values);
      await setSession({ token: payload.access_token, user: payload.user });
      return payload;
    },
    onSuccess: () => {
      showSuccessToast("Login realizado com sucesso.");
      router.replace("/stores");
    },
  });

  const submit = form.handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync(values);
    } catch (error) {
      form.setError("root", { message: getApiErrorMessage(error) });
    }
  });

  return {
    form,
    submit,
    isSubmitting: mutation.isPending,
  };
}
