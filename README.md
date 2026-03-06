 (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF' 
diff --git a/README.md b/README.md
index e69de29bb2d1d6434b8b29ae775ad8c2e48c5391..ae0c26ff2c3cccf741ffc541c26386b350d86aab 100644
--- a/README.md
+++ b/README.md
@@ -0,0 +1,79 @@
+# Featch API Feature
+
+Este projeto implementa uma feature em **TypeScript** para consumir a API pública do GitHub com `fetch`, montar estruturas de dados e exibir resultados no terminal.
+
+## Objetivo da feature
+
+A proposta desta entrega foi:
+
+- Buscar dados de usuários do GitHub por login.
+- Armazenar usuários em memória com um recorte de campos relevantes.
+- Buscar repositórios de um usuário e mapear apenas os campos principais.
+- Exibir uma visão simplificada dos usuários.
+- Ordenar os usuários pelo número de repositórios públicos.
+
+## O que foi desenvolvido
+
+### 1) Tipagem com interfaces
+Foram criadas interfaces para padronizar os dados recebidos:
+
+- `User`: informações do perfil (`id`, `login`, `name`, `bio`, `public_repos`, `repos_url`).
+- `Repo`: informações de repositório (`id`, `name`, `description`, `fork`, `stargazers_count`).
+
+### 2) Consumo da API do GitHub
+A feature usa `fetch` para chamar:
+
+- `https://api.github.com/users/{id}` para dados de usuário.
+- `https://api.github.com/users/{id}/repos` para lista de repositórios.
+
+Em caso de resposta inválida, a aplicação lança erro com mensagem de falha de busca.
+
+### 3) Fluxos principais implementados
+
+- `runFecthUser(id)`: busca um usuário e salva em `listUser` apenas os campos definidos.
+- `runRepoLib(id)`: busca repositórios do usuário e imprime no console uma versão filtrada.
+- `showUsers()`: mostra uma lista resumida com `login` e `public_repos`.
+- `userSort()`: ordena os usuários carregados por quantidade de repositórios públicos.
+- `main()`: executa o fluxo completo com usuários de exemplo.
+
+## Estrutura do projeto
+
+```bash
+src/
+  api_module.ts   # regras principais da feature (fetch, listas, ordenação)
+  index.ts        # ponto de entrada e execução das funções
+```
+
+## Como executar
+
+### Pré-requisitos
+
+- Node.js 18+
+- npm
+
+### Passos
+
+```bash
+npm install
+npm run build
+node src/index.js
+```
+
+> Observação: o projeto compila TypeScript para JavaScript com `tsc`.
+
+## Resultado esperado
+
+Ao executar, você verá no terminal:
+
+- Usuários adicionados à lista `listUser`.
+- Lista de repositórios filtrados para o usuário solicitado.
+- Resumo dos usuários carregados.
+- Lista ordenada por `public_repos`.
+
+## Próximas melhorias sugeridas
+
+- Corrigir nomes para manter consistência (`runFecthUser` → `runFetchUser`).
+- Tipar corretamente o retorno de repositórios como array (`Promise<Repo[]>`).
+- Tratar erros com mensagens mais detalhadas e contexto.
+- Adicionar testes automatizados.
+- Evitar duplicidade de execução de usuário entre `index.ts` e `main()`.
 
EOF
)
