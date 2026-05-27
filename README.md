# Projeto - API, Harry Potter

<p align="center">
  <img src="logo.png" alt="logo api busca harry potter" width="20%"> <br>
  <img src="https://img.shields.io/badge/Hogwarts-%236667AB?style=for-the-badge&label=Welcome%20to&labelColor=%23210635" />
</p> 

<p align="center">
    <img src="https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
    <img src="https://img.shields.io/badge/CSS-%23663399?style=for-the-badge&logo=css&logoColor=%23fffff&color=%231572B6" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>


## 📌 Índice
1. [Descrição](#-descrição)
2. [Funcionalidades](#-funcionalidades)
3. [Tecnologias Utilizadas](#️-tecnologias-utilizadas)
4. [Fonte Personalizada](#-fonte-personalizada)
5. [Como usar](#-como-usar)
6. [Deploy](#-deploy)
7. [Demonstração da Página](#-demonstração-da-página)
8. [Como executar o projeto](#-como-executar-o-projeto)
9. [Sobre a Autora](#-sobre-a-autora)

## 📋 Descrição

O projeto consiste em uma aplicação web que consome a [HP API](https://hp-api.onrender.com) para buscar e exibir informações sobre os personagens do universo Harry Potter.
 
Basta digitar o nome de um personagem e a aplicação retorna dados como casa, patrono, data de nascimento e foto, com interface semelhante a um documento de identificação.

## ✨ Funcionalidades
 
- 🔍 **Busca por nome** → Pesquise qualquer personagem digitando o nome e pressionando Enter ou saindo do campo.
- 🏰 **Exibição de dados** → Exibe casa, patrono e data de nascimento.
- ✅ **Validação de entrada** → Normaliza o texto digitado removendo acentos e caracteres especiais para uma busca mais precisa.
- ⚠️ **Tratamento de erros** → Feedback ao usuário caso o personagem não seja encontrado ou a API esteja indisponível.


## 🛠️ Tecnologias Utilizadas
 
| Tecnologia | Uso |
|---|---|
| **HTML5** | Estrutura da página e dos campos do formulário |
| **CSS3** | Estilização da interface |
| **JavaScript** | Lógica de busca, consumo da API, validação e preenchimento dinâmico do formulário |
| **HP API** | Fonte de dados dos personagens — [hp-api.onrender.com](https://hp-api.onrender.com) |

## 🔤 Fonte Personalizada
 
O projeto utiliza a fonte **Harry P**, que recria a tipografia característica do universo Harry Potter.
 
Por questões de licença, a fonte **não está incluída no repositório**. Para utilizá-la:
 
1. Acesse: [dafont.com/pt/harry-p.font](https://www.dafont.com/pt/harry-p.font)
2. Faça o download gratuito
3. Adicione o arquivo `.ttf` ou `.woff` na pasta do projeto
4. Referencie no CSS com `@font-face`:

```css
@font-face 
{
    font-family: 'HarryP';
    src: url('HARRYP__.TTF') format('truetype');
}
```

## 🧙 Como usar a API
 
Este projeto consome a **HP API**, uma API pública e gratuita sem necessidade de cadastro, chave ou autenticação.
 
### 1. Endpoint utilizado
 
```
GET https://hp-api.onrender.com/api/characters
```

A requisição retorna um array com todos os personagens. Não há busca por nome direto na URL, o filtro é feito localmente no JavaScript.
 
### 2. Fazendo a requisição
 
```javascript
const response = await fetch('https://hp-api.onrender.com/api/characters');
const characters = await response.json();
```
 
### 3. Filtrando o personagem pelo nome
 
Como a API retorna todos os personagens de uma vez, use `.find()` para localizar o que deseja. A função `validarNome()` normaliza o texto para evitar erros com acentos, maiúsculas e espaços:
 
```javascript
const validarNome = (name) =>
{
    return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z\s]/g, '')
    .toLowerCase()
    .trim();
}
 
const personagem = characters.find(c =>
    validarNome(c.name) === validarNome(searchValue)
);
```
 
### 4. Campos disponíveis no retorno
 
Cada objeto do array retornado pela API, contém os campos a seguir e ainda mais opções:
 
| Campo | Tipo | Descrição |
|---|---|---|
| `name` | string | Nome completo do personagem |
| `house` | string | Casa de Hogwarts |
| `dateOfBirth` | string | Data de nascimento |
| `patronus` | string | Forma do patrono |
| `ancestry` | string | Ancestralidade (pure-blood, half-blood, etc.) |
| `alive` | boolean | Se o personagem está vivo |
| `image` | string | URL da imagem do personagem |
| `alternate_names` | array | Lista de outros nomes conhecidos |
 
### 5. Exemplo de objeto retornado
 
```json
{
  "name": "Harry Potter",
  "house": "Gryffindor",
  "dateOfBirth": "31-07-1980",
  "patronus": "stag",
  "ancestry": "half-blood",
  "alive": true,
  "image": "https://hp-api.onrender.com/images/harry.jpg",
  "alternate_names": ["The Boy Who Lived", "The Chosen One"]
}
```
 
> ⚠️ Alguns personagens podem ter campos vazios `""` caso a informação não esteja disponível na base de dados da API.


## 🔗 Deploy

<p align="center">
    <a href="https://niveasofia.github.io/projeto-api-hp/">
        <img src="https://img.shields.io/badge/O%20PROJETO-%23210635?style=for-the-badge&label=ACESSE&labelColor=%237B337E"/>
    </a>
</p>

## 📸 Demonstração da Página
<div align="center">
  <img src="hp-api.gif" height="450" controls> <br> <br>
</div>

## 🚀 Como executar o projeto
 
⚠️ Necessário ter o Git instalado e configurado. ⚠️
 
1. Acesse uma pasta do seu computador pelo terminal:
```bash
cd C:\Users\usuario\documentos\projetos
```
 
2. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
```
 
3. Abra a pasta clonada e execute o arquivo `index.html` no navegador.
> ⚠️ **Aviso sobre a API**
>
> A HP API está hospedada no **Render** com plano gratuito. Caso a requisição demore para responder, aguarde alguns segundos, pois o servidor pode estar saindo do modo de hibernação.

## 👩‍💻 Sobre a Autora

[Nivea Sofia](https://github.com/niveasofia) <br>
<p>Estudante de Engenharia de Software na Unicesumar, aprimorando e expandindo os conhecimentos sobre HTML, CSS e Javascript em cada projeto. </p>