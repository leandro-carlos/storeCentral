import { instance } from "@/service/instance";
import { useMutation } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { router } from "expo-router";
import { useState } from "react";

export default function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = useMutation({
    mutationFn: async () => {
      const response = await instance.post("/auth/login", {
        email,
        password,
      });
      return response?.data;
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

  const handleGoToForgotPassword = () => {
    // @ts-ignore
    router.navigate("/(auth)/contactAdmin");
  };

  return {
    email,
    password,
    setEmail,
    setPassword,
    handleLogin,
    handleGoToForgotPassword,
  };
}
