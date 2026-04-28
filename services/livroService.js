const livroService = {

    listar: () => {
        return livroRepository.listar();
    },

    adicionar: (livro) => {
        if (!livro.titulo || !livro.autor) {
            alert("Título e autor são obrigatórios!");
            return;
        }
        return livroRepository.salvar(livro);
    },

    remover: (id) => {
        return livroRepository.remover(id);
    }
};