# App de Avaliação do PDV 💚

Aplicativo para os clientes avaliarem o atendimento de cada colaborador através de um **QR Code individual**. As respostas são **anônimas** e aparecem em tempo real num **dashboard** com sugestões de melhoria por colaborador.

## O que cada arquivo faz

| Arquivo | Função |
|---|---|
| `index.html` | Página que o **cliente** abre ao escanear o QR Code. Dá a nota (1 a 5 ⭐) e comentário opcional. |
| `painel.html` | **Seu painel** (protegido por senha): cadastra colaboradores, gera/imprime QR Codes e mostra o dashboard. |
| `firebase-config.js` | Onde você cola a chave do Firebase e define a senha do painel. |

---

## Passo 1 — Criar o banco de dados (Firebase, grátis)

1. Acesse https://console.firebase.google.com e clique em **Adicionar projeto**. Dê um nome (ex.: `avaliacao-pdv`) e conclua.
2. No menu lateral, vá em **Criar** → **Realtime Database** → **Criar banco de dados**.
   - Escolha o local e selecione **"Iniciar no modo de teste"** (libera leitura/escrita por enquanto).
3. Clique no ícone de engrenagem ⚙️ → **Configurações do projeto** → role até **Seus apps** → clique no ícone **Web `</>`**.
   - Registre o app (qualquer apelido) e o Firebase vai mostrar um trecho com `const firebaseConfig = {...}`.
4. Copie esses valores e cole no arquivo **`firebase-config.js`**, substituindo os `COLE_AQUI`.
5. Nesse mesmo arquivo, troque a `SENHA_PAINEL` por uma senha sua.

### Regras de segurança recomendadas (depois de testar)
Para que o cliente só consiga **enviar** avaliação (e não apagar nada), cole isto na aba **Regras** do Realtime Database:

```json
{
  "rules": {
    "colaboradores": { ".read": true, ".write": true },
    "avaliacoes": {
      ".read": true,
      "$id": { ".write": "!data.exists()" }
    }
  }
}
```
> Para um controle mais forte (esconder o cadastro do público), me avise que ajusto para usar login do Firebase.

---

## Passo 2 — Publicar no GitHub (grátis, online)

1. Crie um repositório no GitHub (ex.: `avaliacao-pdv`).
2. Envie os 4 arquivos (`index.html`, `painel.html`, `firebase-config.js`, `README.md`).
3. No repositório: **Settings** → **Pages** → em *Branch* selecione `main` / `/root` → **Save**.
4. Em ~1 minuto o GitHub mostra o link público, algo como:
   `https://seuusuario.github.io/avaliacao-pdv/`

---

## Passo 3 — Usar no dia a dia

1. Abra `https://seuusuario.github.io/avaliacao-pdv/painel.html` e digite a senha.
2. Na aba **Colaboradores & QR**, cole o link do app no campo de endereço (uma vez só).
3. Cadastre cada colaborador → o **QR Code é gerado na hora**.
4. Clique em **🖨️ Imprimir** → sai uma folha com a mensagem pedindo avaliação + o QR. Entregue/cole no balcão.
5. O cliente escaneia, dá a nota e pronto.
6. Acompanhe tudo na aba **📊 Dashboard**: ranking, média por pessoa, comentários e sugestões de melhoria individuais.

---

## Observações
- O cliente **não precisa se identificar** — a avaliação é anônima.
- O dashboard atualiza **em tempo real**.
- Tudo é gratuito (Firebase plano Spark + GitHub Pages).
- O endereço configurado no painel fica salvo só no seu navegador; se trocar de computador, configure de novo.
