import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { authService } from "@/services/api/authService";
import { getApiErrorMessage } from "@/utils/error";
import { showSuccessToast } from "@/utils/toast";

const registerSchema = z.object({
  name: z.string().min(2, "Informe seu nome."),
  email: z.email("Informe um e-mail valido."),
  password: z
    .string()
    .min(8, "A senha deve ter pelo menos 8 caracteres.")
    .regex(/[A-Z]/, "Inclua uma letra maiuscula.")
    .regex(/[a-z]/, "Inclua uma letra minuscula.")
    .regex(/\d/, "Inclua um numero.")
    .regex(/[^A-Za-z0-9]/, "Inclua um caractere especial."),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export function useRegisterForm() {
  const form = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const mutation = useMutation({
    mutationFn: authService.register,
    onSuccess: () => {
      showSuccessToast("Cadastro realizado. Entre com suas credenciais.");
      router.replace("/login");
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
