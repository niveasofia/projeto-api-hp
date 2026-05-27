'use strict';

const character = document.getElementById('character');
const dialog = document.getElementById('dialog');
const btnOpen = document.getElementById('btnOpen');
const btnClose = document.getElementById('btnClose');
const imageContainer = document.getElementById('imageContainer');
const nameCharacter = document.getElementById('nameCharacter');

//função de click no botão entrar, chama a função para pesquisar o personagem
btnOpen.addEventListener("click", async function()
{
    await pesquisarPersonagem();
});

btnClose.addEventListener("click", function ()
{
    dialog.close();
    document.getElementById('character').value = '';
});

//Ao dar enter, o programa pesquisa pelo nome
character.addEventListener('keypress', (event) =>
{
    if (event.key === 'Enter')
    {
        event.preventDefault();
        pesquisarPersonagem();
    }
});

//Função para limpar formulário
const limparForms = () => 
{
    document.getElementById('house').value = '';
    document.getElementById('birth').value = '';
    document.getElementById('patronus').value = '';

    if (imageContainer) imageContainer.innerHTML = '';
    if (nameCharacter) nameCharacter.innerHTML = '';
}

//Função para preencher os campos
const preencherForms = (name) =>
{
    imageContainer.innerHTML = `<img src="${name.image}" alt="${name.name}">`;  //.innerHTML - insere um conteúdo pré-definido no HTML
    nameCharacter.textContent = name.name;                                      //.textContent - insere textos no HTML.

    document.getElementById('house').value = name.house;
    document.getElementById('birth').value = name.dateOfBirth;
    document.getElementById('patronus').value = name.patronus;
}

const validarNome = (name) =>
{
    return name
    .normalize("NFD")                   //se o valor não é string, será convertido para uma
    .replace(/[\u0300-\u036f]/g, '')    //retorna uma nova string com as correspondências de um padrão, substituídas por um determinado caractere
    .replace(/[^a-zA-Z\s]/g, '')
    .toLowerCase()                      //conversão para minúsculas
    .trim();                            //remove espaços em branco, no início ou fim;
}

//função para pesquisar o personagem
const pesquisarPersonagem = async () =>
{
    limparForms();

    const searchValue = character.value.trim(); //pega o texto digitado, e remove os espaços no início e fim (caso tenha);

    if(!validarNome(searchValue))
    {
        alert ('Personagem incorreto!');
        return;
    }

    try 
    {
        const response = await fetch ('https://hp-api.onrender.com/api/characters');
        const characters = await response.json();

        const name = characters.find (c => 
            validarNome(c.name) === validarNome(searchValue) // .find retorna o primeiro valor do array, que é o nome e então faz a comparação
        );

        if (!name)
        {
            document.getElementById('character').value = '';
            alert('Personagem não encontrado');
            return;
        }
        else
        {
            preencherForms(name);
            dialog.showModal();
        }
    }
    catch (error)
    {
        alert("Erro, tente novamente");
    }
}

character.addEventListener('focusout', pesquisarPersonagem);