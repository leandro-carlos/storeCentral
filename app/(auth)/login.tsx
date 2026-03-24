import { Button, Input, Screen, Text } from "@/library";
import useLogin from "@/viewControllers/useLogin";
import { Pressable, View } from "react-native";

export default function Login() {
  const {
    email,
    password,
    setEmail,
    setPassword,
    handleLogin,
    handleGoToForgotPassword,
  } = useLogin();

  return (
    <Screen>
      <Text variant="title" weight="bold">
        Entrar
      </Text>
      <Text variant="caption">Acesse sua conta.</Text>

      <View>
        <Input
          placeholder="E-mail"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Input
          placeholder="Senha"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable onPress={handleGoToForgotPassword}>
          <Text variant="caption" weight="medium">
            Esqueci minha senha
          </Text>
        </Pressable>

        <Button
          loading={handleLogin?.isPending}
          title="Entrar"
          onPress={() => handleLogin()}
        />
      </View>
    </Screen>
  );
}
