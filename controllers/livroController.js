const livroController = {
    listarLivros: () => {
        const livros = livroService.listar();
        const lista = document.getElementById("listaLivros");

        lista.innerHTML = "";

        livros.forEach((livro, id) => {
            const item = document.createElement("li");

            item.textContent = `${id} - ${livro.titulo} - ${livro.autor}`;

            lista.appendChild(item);
        });
    },       
    
    adicionarLivro: () => {
        const titulo = prompt("Título do livro:");
        const autor = prompt("Autor do livro:");

        livroService.adicionar({ titulo, autor });
        livroController.listarLivros();
    },

    removerLivro: () => {
        const id = prompt("Digite o id do livro para remover:");

        livroService.remover(id);
        livroController.listarLivros();
    }
};


