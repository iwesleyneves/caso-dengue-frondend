# 🦟 Casos de Dengue — Front-end

Interface web em **React** para **cadastrar, consultar e excluir casos de dengue**. Consome a [API de Casos de Dengue](https://github.com/iwesleyneves/casos-de-dengue-api-spring-boot) (Spring Boot + MySQL).

Projeto prático da disciplina de **DAD 2025** (IFAM).

## 🎯 Finalidade

Oferecer telas para registrar e acompanhar casos de dengue sem precisar usar o Postman. O front-end envia as requisições para a API, que grava os dados no banco.

## ✨ Funcionalidades

- **Cadastrar caso** por formulário, com validação dos campos obrigatórios
- **Preenchimento automático do endereço** ao digitar um CEP de 8 dígitos (logradouro, bairro, município e estado, via ViaCEP)
- **Local de internação condicional:** o campo só aparece (e passa a ser obrigatório) quando a evolução escolhida é **"Internado"**
- **Seleção de sintomas** por caixas de marcação
- **Listar casos** cadastrados
- **Buscar** na lista por nome ou município
- **Ver detalhes** de um caso (dados pessoais, endereço, estado civil, sintomas, evolução e local de internação)
- **Excluir caso**, com confirmação

## 🛠️ Tecnologias

- React (Create React App)
- JavaScript
- [axios](https://axios-http.com) para as requisições HTTP
- CSS (estilos nos próprios componentes)

## ✅ Pré-requisitos

- [Node.js](https://nodejs.org) e npm
- MySQL em execução (usado pela API)
- A [API de Casos de Dengue](https://github.com/iwesleyneves/casos-de-dengue-api-spring-boot) rodando em `http://localhost:8080`, com os **dados de apoio já cadastrados** no banco (sintomas, evoluções, estados civis e locais de internação). O README da API explica como inseri-los. A evolução **"Internado"** precisa existir.

## ⚙️ Instalação

```bash
git clone https://github.com/iwesleyneves/caso-dengue-frondend.git
cd caso-dengue-frondend
npm install
```

## ▶️ Como executar

1. Suba primeiro a API (veja o README do repositório da API).
2. Inicie o front-end:

```bash
npm start
```

O app abrirá em **http://localhost:3000**.

Outros comandos:

```bash
npm test           # executa os testes
npm run build      # gera a versão de produção na pasta build
```

## 🔌 Integração com a API

**URL base:** `http://localhost:8080/api`

| Uso no front-end | Método | Endpoint |
|---|---|---|
| Listar casos | `GET` | `/api/casos` |
| Ver detalhes de um caso | `GET` | `/api/casos/{id}` |
| Cadastrar caso | `POST` | `/api/casos` |
| Excluir caso | `DELETE` | `/api/casos/{id}` |
| Buscar endereço pelo CEP | `GET` | `/api/casos/viacep/{cep}` |
| Carregar sintomas | `GET` | `/api/sintomas` |
| Carregar evoluções | `GET` | `/api/evolucoes` |
| Carregar estados civis | `GET` | `/api/estadocivil` |
| Carregar locais de internação | `GET` | `/api/localinternacao` |

Ao abrir o formulário, o front-end carrega as quatro listas de apoio da API. Se alguma falhar, aparece o aviso "Erro ao carregar dados iniciais."

**CORS:** a API já libera requisições de qualquer origem, então o React (porta 3000) consegue chamá-la na porta 8080 sem configuração extra.

### Dados enviados ao cadastrar um caso

O corpo da requisição usa **ids** para sintomas, evolução, estado civil e local de internação. O `localInternacaoId` só é enviado quando a evolução é "Internado"; caso contrário vai `null`:

```json
{
  "nome": "Maria da Silva",
  "dataNascimento": "1990-05-20",
  "idade": 35,
  "sexo": "F",
  "cep": "69036110",
  "logradouro": "Rua Exemplo",
  "numero": "100",
  "complemento": "Casa",
  "bairro": "Compensa",
  "municipio": "Manaus",
  "estado": "AM",
  "sintomasIds": [1, 2],
  "dataInicioSintomas": "2025-03-10",
  "evolucaoId": 1,
  "localInternacaoId": null,
  "estadoCivilId": 1
}
```

As datas usam o formato `AAAA-MM-DD`.

### Busca de endereço pelo CEP

`GET /api/casos/viacep/{cep}` devolve:

```json
{
  "cep": "69036-110",
  "logradouro": "...",
  "complemento": "",
  "bairro": "...",
  "localidade": "Manaus",
  "uf": "AM"
}
```

O formulário usa esses dados para preencher os campos: `localidade` vira `municipio` e `uf` vira `estado`.

### Exemplo de chamada

```javascript
import axios from 'axios';

// Listar casos
const { data: casos } = await axios.get('http://localhost:8080/api/casos');

// Cadastrar um caso
await axios.post('http://localhost:8080/api/casos', payload);

// Excluir um caso
await axios.delete(`http://localhost:8080/api/casos/${id}`);
```

## 📁 Estrutura

```
src
├── components
│   ├── BuscarEndereco.js   # busca de endereço
│   ├── CasoForm.js         # formulário de cadastro de casos
│   └── CasoList.js         # listagem, busca, detalhes e exclusão
├── App.js                  # componente principal (reúne formulário e lista)
├── App.css
├── index.js                # ponto de entrada
├── index.css
├── reportWebVitals.js
└── setupTests.js
```

## 👤 Autor

**Wesley Neves** — [github.com/iwesleyneves](https://github.com/iwesleyneves)