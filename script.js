// Controla o pop-up (bottom sheet) de cada projeto.
// Não precisa mexer aqui pra trocar textos/imagens dos projetos —
// isso é feito direto nos <template> dentro do index.html.

(function () {
    const overlay = document.getElementById('overlay');
    const modal = document.getElementById('modalProjeto');
    const modalConteudo = document.getElementById('modalConteudo');
    const botaoFechar = document.getElementById('fecharModal');
    const botoesAbrir = document.querySelectorAll('.abrir-projeto');

    function abrirModal(idTemplate) {
        const template = document.getElementById(idTemplate);
        if (!template) return;

        modalConteudo.innerHTML = '';
        modalConteudo.appendChild(template.content.cloneNode(true));

        overlay.classList.add('aberto');
        document.body.style.overflow = 'hidden'; // trava o scroll do fundo enquanto o pop-up está aberto
        modal.scrollTop = 0; // sempre abre do topo do conteúdo
        botaoFechar.focus();
    }

    function fecharModal() {
        overlay.classList.remove('aberto');
        document.body.style.overflow = '';
    }

    botoesAbrir.forEach(function (botao) {
        botao.addEventListener('click', function () {
            abrirModal(botao.dataset.projeto);
        });
    });

    botaoFechar.addEventListener('click', fecharModal);

    // Clicar fora do cartão (na área escura) também fecha
    overlay.addEventListener('click', function (evento) {
        if (evento.target === overlay) {
            fecharModal();
        }
    });

    // Tecla Esc fecha
    document.addEventListener('keydown', function (evento) {
        if (evento.key === 'Escape' && overlay.classList.contains('aberto')) {
            fecharModal();
        }
    });
})();
