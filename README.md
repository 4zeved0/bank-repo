# Segurança do Aplicativo

## 1. Proteção contra Engenharia Reversa
### Como proteger:

- **Obfuscação de código**
  - Deixa o código confuso e difícil de entender sem mudar o funcionamento.
  - No JavaScript/TypeScript, podemos usar:
    - Minificação (Terser, Webpack, Esbuild)
    - Obfuscator.io ou javascript-obfuscator

- **Não colocar segredos no frontend**
  - Nunca guardar senhas, chaves ou tokens secretos no navegador.
  - Sempre enviar dados sensíveis via backend seguro.

- **Verificações de integridade**
  - Checar se o site foi modificado ou está em um ambiente suspeito.
  - Mais comum em apps mobile, mas ajuda a dificultar ataques na web.

---

## 2. Proteção contra Vazamento de Dados
### Como proteger:

- **Criptografia**
  - **Em trânsito:** sempre usar HTTPS para proteger dados enviados pelo app.
  - **Em repouso:** criptografar senhas (bcrypt) e dados importantes no banco.

- **Tokens seguros**
  - Usar JWT com tempo de expiração curto.
  - Evitar guardar tokens no `localStorage`;

- **Controle de acesso**
  - Verificar sempre no backend se o usuário tem permissão para cada ação.
  - Nunca confiar apenas no frontend.

- **Monitoramento**
  - Registrar acessos suspeitos.
  - Detectar tentativas de uso indevido.

- **Minimizar dados expostos**
  - Não enviar dados que o usuário não precisa.
  - Aplicar o **princípio do menor privilégio**.
  - Sempre validar a informação que está indo para o Front-end

---

## Projeto

**Fazendo clone com git na máquina**
- Primeiro passo é ter Git e NodeJS na máquina
- Você vai dar o comando: git clone https://github.com/4zeved0/bank-repo.git
- Você vai acessar a pasta raiz do projeto, abrir no terminal e dar o comando **npm i** para instalar as dependências
- Você vai conseguir executar o código utilizando **npm run dev**
- Para fazer o teste com Vitest você pode utilizar **npm run test**

**Funções criadas**
- Você consegue logar utilizando os dados **admin@email.com** e a senha **123456**
- Você será direcionado para Dashboard onde poderá verificar as opções ou encerrar a sessão
- No Dashboard você pode realizar uma transferência inserindo "Nome do Destinatário", "Chave Pix" e "Valor" (Lembrando que são dados ficticios)
- Ao tentar realizar a transferência você vai precisar colocar a senha **123456** a mesma de login para autenticar a transferência
- Ao realizar a transferência os dados do Dashboard serão atualizados
- Para uma melhor experiência foi criado algumas sections ficticias

**Stacks utilizadas**
- React + TypeScript
- Vite
- TailwindCSS + CVA
- shadcn/ui + Radix UI
- React Router Dom
- React Query
- Zustand
- React Hook Form + Zod
- Axios
- Vitest

**Testes**
- Fluxos testados com Vitest
- Exemplo: login, logout, depósito e transferência funcionando corretamente