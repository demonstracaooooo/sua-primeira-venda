'use strict';

const configuracao = globalThis.ofertaSPV;
const movimento = matchMedia('(prefers-reduced-motion: reduce)');
const faixa = document.querySelector('.compra-fixa');
const progresso = document.querySelector('.progresso');

function criar(tag, texto = '') {
  const elemento = document.createElement(tag);
  elemento.textContent = texto;
  return elemento;
}

function caminhoLocal(valor) {
  if (typeof valor !== 'string' || !/^(?:[\w.-]+\/)*[\w.-]+$/.test(valor)) return '';
  if (valor.split('/').some((parte) => parte === '..' || parte === '.')) return '';
  return valor;
}

function preencher(seletor, texto) {
  if (typeof texto !== 'string' || !texto.trim()) return;
  document.querySelectorAll(seletor).forEach((elemento) => { elemento.textContent = texto; });
}

function configurarOferta() {
  if (!configuracao) return;
  preencher('[data-nome]', configuracao.nome);
  preencher('[data-preco]', configuracao.preco);
  preencher('[data-parcelas]', configuracao.parcelas);
  preencher('[data-garantia]', configuracao.garantia);

  try {
    const destino = new URL(configuracao.pagamento);
    if (destino.protocol === 'https:' && destino.hostname === 'pay.kiwify.com.br' &&
        !destino.username && !destino.password && !destino.port && destino.searchParams.get('afid')) {
      document.querySelectorAll('[data-compra]').forEach((link) => { link.href = destino.href; });
    }
  } catch {
    // Os links estáticos preservam o destino original da oferta.
  }

  if (configuracao.beneficios.length) {
    document.querySelector('#beneficios').replaceChildren(...configuracao.beneficios.map((texto) => criar('li', texto)));
  }
  if (configuracao.modulos.length) {
    const modulos = configuracao.modulos.map(([titulo, descricao]) => {
      const linha = criar('li');
      const conteudo = criar('div');
      conteudo.append(criar('strong', titulo), criar('p', descricao));
      linha.append(conteudo);
      return linha;
    });
    document.querySelector('#modulos').replaceChildren(...modulos);
  }

  const imagens = [
    ['.hero-arte img', configuracao.imagens.hero],
    ['.equipamentos img', configuracao.imagens.estudio]
  ];
  for (const [seletor, valor] of imagens) {
    const caminho = caminhoLocal(valor);
    if (caminho && document.querySelector(seletor).getAttribute('src') !== caminho) {
      document.querySelector(seletor).src = caminho;
    }
  }

  const contato = document.querySelector('#contato');
  if (/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(configuracao.contato)) {
    contato.href = 'mailto:' + configuracao.contato;
    contato.hidden = false;
  }
}

function prepararComprovacoes() {
  if (!configuracao) return;
  const grupo = document.querySelector('#comprovacoes');
  for (const dados of [...configuracao.resultados, ...configuracao.depoimentos]) {
    if (!dados.titulo || !dados.origem) continue;
    const item = criar('article');
    item.append(criar('h3', dados.titulo));
    const arquivo = caminhoLocal(dados.imagem);
    if (arquivo) {
      const link = criar('a');
      link.href = arquivo;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const imagem = criar('img');
      imagem.src = arquivo;
      imagem.loading = 'lazy';
      imagem.alt = dados.alt || 'Ver imagem ampliada';
      link.append(imagem);
      item.append(link);
    }
    if (dados.texto) item.append(criar('p', dados.texto));
    const origem = criar('p', 'Origem: ' + dados.origem);
    origem.className = 'origem';
    item.append(origem);
    grupo.append(item);
  }
  if (grupo.childElementCount) {
    grupo.append(criar('p', 'Resultados individuais variam.'));
    grupo.hidden = false;
  }
}

const botoesFluxo = [...document.querySelectorAll('[data-etapa]')];
const etapas = [
  'Escolha uma dúvida do seu público e transforme a resposta em um conteúdo fácil de entender.',
  'Publique onde esse público já está e observe quais temas e formatos alcançam mais pessoas.',
  'Responda às perguntas que surgirem e explique como a oferta se encaixa na necessidade apresentada.',
  'Apresente um próximo passo claro para que quem tiver interesse possa conhecer a oferta.'
];
botoesFluxo.forEach((botao, indice) => botao.addEventListener('click', () => {
  botoesFluxo.forEach((alvo) => alvo.setAttribute('aria-pressed', String(alvo === botao)));
  document.querySelector('#fluxo-detalhe').textContent = etapas[indice];
}));

const hero = document.querySelector('.hero');
const final = document.querySelector('.final');
const arte = document.querySelector('.hero-arte');
let quadro = 0;
function atualizarRolagem() {
  quadro = 0;
  const altura = document.documentElement.scrollHeight - innerHeight;
  progresso.style.transform = 'scaleX(' + (altura > 0 ? scrollY / altura : 0) + ')';
  faixa.hidden = hero.getBoundingClientRect().bottom > 100 || final.getBoundingClientRect().top < innerHeight * .78;
  if (!movimento.matches && innerWidth > 680 && scrollY <= hero.offsetHeight) {
    arte.style.translate = '0 ' + Math.min(55, scrollY * .11) + 'px';
  } else {
    arte.style.removeProperty('translate');
  }
}
function agendarRolagem() {
  if (!quadro) quadro = requestAnimationFrame(atualizarRolagem);
}
addEventListener('scroll', agendarRolagem, { passive: true });
addEventListener('resize', agendarRolagem);
movimento.addEventListener?.('change', agendarRolagem);
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('com-movimento');
  const revelar = new IntersectionObserver((entradas, observador) => {
    for (const { target, isIntersecting } of entradas) {
      if (isIntersecting) {
        target.classList.add('visivel');
        observador.unobserve(target);
      }
    }
  }, { threshold: .1 });
  document.querySelectorAll('.revela').forEach((elemento) => revelar.observe(elemento));
}

if (matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.magnetico').forEach((botao) => {
    botao.addEventListener('pointermove', (evento) => {
      if (movimento.matches) return;
      const { left, top, width, height } = botao.getBoundingClientRect();
      botao.style.translate = (evento.clientX - left - width / 2) * .11 + 'px ' +
        (evento.clientY - top - height / 2) * .16 + 'px';
    });
    botao.addEventListener('pointerleave', () => botao.style.removeProperty('translate'));
  });
}

configurarOferta();

prepararComprovacoes();

atualizarRolagem();


function prepararCarrosselResultados() {
  const secao = document.querySelector('#resultados');
  if (!secao) return;
  const pista = secao.querySelector('#carrossel-resultados');
  const controles = secao.querySelector('.resultados-controles');
  const rotacao = secao.querySelector('[data-rotacao]');
  let rodando = !movimento.matches && 'IntersectionObserver' in window;
  let visivel = false;
  let cursorDentro = false;
  let gesto = false;
  controles.hidden = false;

  function mover(direcao) {
    const maximo = pista.scrollWidth - pista.clientWidth;
    if (maximo <= 0) return;
    const passo = pista.firstElementChild.getBoundingClientRect().width + 14;
    const inicio = pista.scrollLeft;
    let destino = inicio + passo * direcao;
    if (direcao > 0 && inicio >= maximo - 2) destino = 0;
    if (direcao < 0 && inicio <= 2) destino = maximo;
    pista.scrollTo({ left: destino, behavior: movimento.matches ? 'auto' : 'smooth' });
  }

  function atualizarRotacao() {
    rotacao.textContent = rodando ? 'Pausar' : 'Reproduzir';
    rotacao.setAttribute('aria-label', rodando ? 'Pausar movimento dos resultados' : 'Reproduzir movimento dos resultados');
  }

  controles.querySelectorAll('[data-resultado]').forEach((botao) => {
    botao.addEventListener('click', () => mover(Number(botao.dataset.resultado)));
  });
  rotacao.addEventListener('click', () => {
    rodando = !rodando;
    atualizarRotacao();
  });
  pista.addEventListener('pointerenter', (evento) => { cursorDentro = evento.pointerType === 'mouse'; });
  pista.addEventListener('pointerleave', () => { cursorDentro = false; });
  pista.addEventListener('pointerdown', () => { gesto = true; });
  for (const evento of ['pointerup', 'pointercancel']) {
    window.addEventListener(evento, () => { gesto = false; });
  }
  movimento.addEventListener?.('change', () => {
    if (movimento.matches) {
      rodando = false;
      atualizarRotacao();
    }
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
    }, { threshold: .35 }).observe(pista);
    setInterval(() => {
      const focoManual = pista.contains(document.activeElement) ||
        (controles.contains(document.activeElement) && document.activeElement !== rotacao);
      if (rodando && visivel && !cursorDentro && !gesto && !focoManual && !document.hidden) mover(1);
    }, 5000);
  } else {
    rotacao.hidden = true;
  }
  atualizarRotacao();
}

prepararCarrosselResultados();

const ampliacao = document.querySelector('#print-ampliado');
document.querySelectorAll('.abrir-print').forEach((botao) => {
  botao.addEventListener('click', () => {
    ampliacao.querySelector('img').src = botao.querySelector('img').src;
    ampliacao.showModal();
  });
});
ampliacao.querySelector('button').addEventListener('click', () => ampliacao.close());
