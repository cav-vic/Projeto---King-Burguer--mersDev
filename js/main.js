// ============================================
// Nosso Menu - Filtros por categoria
// ============================================

// Inicializa os filtros da secao "Nosso Menu".
// Responsabilidades:
// 1) Marcar visualmente qual filtro esta ativo.
// 2) Mostrar/esconder cards conforme categoria.
// 3) Resetar o estado de flip dos itens que forem escondidos.
const initMenuFilters = () => {
  // Limita a busca de elementos para dentro da secao do menu.
  // Se a secao nao existir nesta pagina, encerra sem erro.
  const section = document.querySelector('#nosso-menu');
  if (!section) return;

  // Botoes de filtro (ex.: todos, burgers, combos...).
  const filterButtons = section.querySelectorAll('[data-filter]');
  // Itens/cartoes que serao filtrados.
  const items = section.querySelectorAll('.menu-flip-section__item');

  // Aplica o filtro recebido e sincroniza UI + acessibilidade.
  const applyFilter = (filter) => {
    // Atualiza estado ativo de cada botao e aria-pressed para leitores de tela.
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    // Percorre todos os itens para decidir se devem aparecer.
    items.forEach((item) => {
      // Categoria vinda do data-category no HTML.
      const category = item.dataset.category;
      // Regra: "todos" mostra tudo; caso contrario, compara categoria.
      const shouldShow = filter === 'todos' || category === filter;
      // Usa atributo hidden (semantico) para ocultar/exibir item.
      item.hidden = !shouldShow;

      // Se o item for ocultado, garante que o cartao volte para frente
      // para nao preservar estado visual inconsistente quando reaparecer.
      if (!shouldShow) {
        const card = item.querySelector('[data-card-flip]');
        const toggle = item.querySelector('.menu-flip-card__toggle');
        if (card) card.classList.remove('is-flipped');
        if (toggle) toggle.setAttribute('aria-pressed', 'false');
      }
    });
  };

  // Liga cada botao ao seu filtro correspondente.
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      // Protecao: ignora botoes sem data-filter definido.
      if (!filter) return;
      applyFilter(filter);
    });
  });
};

// ============================================
// Nosso Menu - Flip por toque/clique
// ============================================

// Controla o comportamento de "virar card" no menu.
// Regras de UX:
// - Somente 1 card aberto por vez.
// - Clique fora fecha todos.
// - Tecla Escape fecha todos.
const initMenuCardFlip = () => {
  // Todos os cards que suportam flip.
  const cards = document.querySelectorAll('[data-card-flip]');
  // Se nao houver card na pagina, encerra silenciosamente.
  if (!cards.length) return;

  // Fecha todos os cards, exceto um opcional (usado ao abrir um novo).
  const closeCards = (exceptCard = null) => {
    cards.forEach((card) => {
      // Mantem aberto apenas o card passado como excecao.
      if (card === exceptCard) return;
      card.classList.remove('is-flipped');
      const toggle = card.querySelector('.menu-flip-card__toggle');
      // Mantem atributo ARIA coerente com estado visual.
      if (toggle) toggle.setAttribute('aria-pressed', 'false');
    });
  };

  // Configura o botao de flip de cada card.
  cards.forEach((card) => {
    const toggle = card.querySelector('.menu-flip-card__toggle');
    // Alguns cards podem nao ter botao; nesse caso ignora.
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      // Descobre se este clique deve abrir (true) ou fechar (false) o card.
      const willFlip = !card.classList.contains('is-flipped');
      // Fecha os demais para manter apenas um aberto por vez.
      closeCards(card);
      // Aplica o novo estado no card clicado.
      card.classList.toggle('is-flipped', willFlip);
      // Atualiza estado ARIA do botao.
      toggle.setAttribute('aria-pressed', String(willFlip));
    });
  });

  // Clique fora de qualquer card fecha todos.
  document.addEventListener('click', (event) => {
    const target = event.target;
    // Narrowing de tipo para garantir uso seguro de closest().
    if (!(target instanceof Element)) return;
    if (!target.closest('[data-card-flip]')) closeCards();
  });

  // Atalho de teclado para acessibilidade e usabilidade.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeCards();
  });
};

// ============================================
// Inicializacao
// ============================================

// Aguarda o HTML carregar para so entao buscar elementos e registrar eventos.
document.addEventListener('DOMContentLoaded', () => {
  // Ativa filtro de categorias.
  initMenuFilters();
  // Ativa interacao de flip dos cards.
  initMenuCardFlip();
});