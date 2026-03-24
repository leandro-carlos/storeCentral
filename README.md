# Store Central Mobile

Aplicativo mobile em React Native com Expo para autenticacao JWT, gestao de lojas e produtos integrados ao backend do desafio tecnico.

## Como rodar

1. Instale as dependencias:

```bash
yarn
```

2. Configure a URL da API:

```bash
# PowerShell
$env:EXPO_PUBLIC_API_BASE_URL="http://SEU-IP-OU-DOMINIO:3000"
```

3. Inicie o app:

```bash
yarn start
```

Opcionalmente:

```bash
yarn android
yarn ios
yarn web
```

## Como configurar a base URL

- O app le a variavel publica `EXPO_PUBLIC_API_BASE_URL`.
- Se a API estiver rodando localmente, use um IP acessivel pelo emulador ou dispositivo fisico.
- O fallback em desenvolvimento e `http://localhost:3000`, mas para dispositivo fisico isso normalmente nao funciona sem IP de rede.

## Como testar o fluxo

1. Abra o app sem token salvo: ele entra no fluxo publico.
2. Cadastre um usuario em `Cadastro`.
3. Faça login com email e senha.
4. Valide a listagem de lojas, busca por nome e filtro por endereco.
5. Crie, edite e exclua lojas.
6. Entre em uma loja e valide a listagem de produtos.
7. Crie, edite e exclua produtos.
8. Verifique o campo de preco:
   - o input aceita digitacao amigavel em reais
   - a API recebe `priceInCents`
   - a listagem exibe o valor formatado em BRL
9. Faça logout e confirme a limpeza da sessao.

## Decisoes tecnicas

- `expo-router` foi mantido como camada de rotas para aproveitar a base do projeto, com guardas separando fluxo publico e autenticado.
- Sessao persistida com `expo-secure-store`.
- `axios` centralizado com interceptor de token e limpeza global da sessao em `401`.
- `React Query` para cache, busca e invalidação de dados.
- `zustand` para estado de autenticacao.
- `react-hook-form` + `zod` para validacao de formularios.
- Utilitarios dedicados para conversao e formatacao de `priceInCents`.

## Scripts uteis

```bash
yarn typecheck
```

## Melhorias futuras

- Debounce de filtros e busca.
- Testes automatizados de interface e servicos.
- Refresh token quando o backend suportar.
- Melhorias de acessibilidade e internacionalizacao.
- Estados de skeleton e pull-to-refresh nas listas.
