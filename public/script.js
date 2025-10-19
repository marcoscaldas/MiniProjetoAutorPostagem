const API_BASE = "http://localhost:3000";

//CARREGAR OS AUTORES 
async function carregarAutores(){

    try {
        const res = await fetch(`${API_BASE}/autores`);
        const autores = await res.json();

        const select = document.getElementById('autorSelect');
        select.innerHTML = `<option value=""> Selecione o autor</option>` 

        autores.forEach( autor =>{ 

            const option = document.createElement('option');
            option.value = autor.id;
            option.textContent = autor.nome;
            select.appendChild(option);
        });
        
    } catch (error) {
        
        console.error('Erro ao carregar autores: ', error)
    }
}
//carregarAutores()

//CARREGAR POSTAGENS
async function carregarPosts(){

    try {
       const res = await fetch(`${API_BASE}/postagens`);
       const posts = await res.json();
       
       const grid = document.getElementById('posts-grid');
       grid.innerHTML = '';

       posts.forEach(post =>{

        const card = document.createElement('div');
        card.className = 'post-card';
        card.innerHTML = `
            <h3>${post.titulo}</h3>  
            <p>${post.conteudo}</p>
            <p class="autor"> Autor: ${post.autor}</p>
        `;
        grid.appendChild(card);
       });

    } catch (error) {
        console.error('Erro ao carregar posts' , error);        
    }
}
//carregarAutores()
//carregarPosts()

//CADASTRAR AUTOR
document.getElementById('form-autor').addEventListener('submit', async e =>{
    e.preventDefault();

    const nome = document.getElementById('nomeAutor').value;
    const email = document.getElementById('emailAutor').value;

    await fetch(`${API_BASE}/autor`, {

        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ nome, email })        
    });

    alert('Autor cadastrado!');
    e.target.reset();
    carregarAutores();
});

//CADASTRAR POSTAGENS 
document.getElementById('form-postagem').addEventListener('submit', async e =>{

    const titulo = document.getElementById('tituloPost').value;
    const conteudo = document.getElementById('conteudoPost').value;
    const autor_id = document.getElementById('autorSelect').value;

    await fetch(`${API_BASE}/postagem`,{

        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({titulo, conteudo, autor_id})
    });

    alert('Postagem cadastrada!');
    e.target.reset();
    carregarPosts();
});

//INICIALIZAR
document.addEventListener('DOMContentLoaded', ()=>{
    carregarAutores();
    carregarPosts();
});