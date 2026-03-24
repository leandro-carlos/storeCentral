import { instance } from "@/service/instance";
import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { router } from "expo-router";

export default function useLogin() {
  const handleLogin = useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      const response = await instance.post("/auth/login", data);
      return response.data;
    },
    onSuccess: (data) => {
      console.log(data);
      Toast.show({
        type: "success",
        text1: "Login realizado com sucesso!",
      });

      router.replace("/home");
    },
    onError: () => {
      Toast.show({
        type: "error",
        text1: "Algo deu errado, tente novamente.",
      });
    },
  });

  return { handleLogin };
}
