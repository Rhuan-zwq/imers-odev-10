document.addEventListener('DOMContentLoaded', () => {
    const cardContainer = document.querySelector('.card-Conteiner');
    let articlesData = [];

    // Carrega os dados do JSON
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            articlesData = data;
            renderCards(articlesData);
        });

    // Função para renderizar os cards na tela
    function renderCards(data) {
        cardContainer.innerHTML = ''; // Limpa o container
        data.forEach((item, index) => {
            const article = document.createElement('article');
            article.innerHTML = `
                <h2>${item.nome}</h2>
                <img src="${item.imagem}" alt="Rank ${item.nome}" style="width:100px; height:auto; margin: 0 auto;">
                <p>${item.MMR}</p>
                <p>${item.descrição}</p>
            `;
            // Adiciona o evento de clique para abrir o modal
            article.addEventListener('click', () => abrirModal(index));
            cardContainer.appendChild(article);
        });
    }

    // Função de busca
    window.iniciarBusca = function() {
        const termoBusca = document.getElementById('campo-busca').value.toLowerCase();
        const resultados = articlesData.filter(item => 
            item.nome.toLowerCase().includes(termoBusca)
        );
        renderCards(resultados);
    }
});

// Funções do Modal
const modalOverlay = document.getElementById('modal-overlay');
const modalImg = document.getElementById('modal-img');
const modalText = document.getElementById('modal-text');
const mainContent = document.querySelector('main');

function abrirModal(index) {
    // Precisamos buscar os dados novamente ou usar a variável global
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            const item = data[index];
            modalImg.src = item.imagem;
            modalImg.alt = `Rank ${item.nome}`;
            modalText.innerHTML = `
                <h2>${item.nome}</h2>
                <p>${item.MMR}</p>
                <p>${item.descrição}</p>
            `;
            mainContent.classList.add('main--hidden'); // Adiciona a classe para esvanecer
            modalOverlay.style.display = 'flex';
        });
}

function fecharModal() {
    mainContent.classList.remove('main--hidden'); // Remove a classe para reaparecer
    modalOverlay.style.display = 'none';
}

// Fecha o modal se o usuário clicar fora do conteúdo
modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
        fecharModal();
    }
});

// Fecha o modal se o usuário pressionar a tecla 'Escape'
window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalOverlay.style.display === 'flex') {
        fecharModal();
    }
});