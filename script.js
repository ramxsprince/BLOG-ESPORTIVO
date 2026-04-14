const defaultNews = [
    {
        id: 1,
        title: "Inter e Grêmio se preparam para o clássico decisivo",
        category: "Geral",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
        content: "O clima em Porto Alegre esquenta para o próximo Gre-Nal...",
        opinion: "Acredito que o fator casa será determinante para o resultado final.",
        date: "14/04/2026"
    }
];

function init() {
    if (!localStorage.getItem('news')) {
        localStorage.setItem('news', JSON.stringify(defaultNews));
    }
    renderHome();
}

function renderHome() {
    const container = document.getElementById('news-container');
    if (!container) return;

    const news = JSON.parse(localStorage.getItem('news'));
    container.innerHTML = news.map(item => `
        <div class="card">
            <img src="${item.image}">
            <div class="card-body">
                <small style="color:var(--primary)">${item.category}</small>
                <h3>${item.title}</h3>
                <button class="btn-read" onclick="goToNews(${item.id})">LER AGORA</button>
            </div>
        </div>
    `).join('');
}

function goToNews(id) {
    localStorage.setItem('currentNewsId', id);
    window.location.href = 'noticia.html';
}

const form = document.getElementById('news-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const news = JSON.parse(localStorage.getItem('news'));
        const newPost = {
            id: Date.now(),
            title: document.getElementById('title').value,
            image: document.getElementById('image').value,
            content: document.getElementById('content').value,
            opinion: document.getElementById('opinion').value,
            category: "Exclusivo",
            date: new Date().toLocaleDateString('pt-BR')
        };
        news.unshift(newPost);
        localStorage.setItem('news', JSON.stringify(news));
        window.location.href = 'index.html';
    });
}

init();