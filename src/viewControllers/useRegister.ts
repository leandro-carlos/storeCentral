import { instance } from "@/service/instance";
import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { router } from "expo-router";

export default function useRegister() {
  const handleRegister = useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      const response = await instance.post("/auth/register", data);
      return response.data;
    },
    onSuccess: (data) => {
      console.log(data);
      Toast.show({
        type: "success",
        text1: "Registro realizado com sucesso!",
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

  return { handleRegister };
}
