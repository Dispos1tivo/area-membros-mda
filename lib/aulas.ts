/**
 * Aulas que ensinam a usar o app (vídeos não listados no YouTube).
 * Cópia da lista do app (metodo-app/js/aulas.js): aula nova lá = aula nova aqui,
 * com a imagem em public/app/aulas/aula-N-N.jpg.
 */
export type Aula = { id: string; titulo: string; duracao: string; yt: string }

export const AULAS: Aula[] = [
  { id: '1.1', titulo: 'Primeiro acesso: crie sua senha e entre', duracao: '1:19', yt: 'XwsjifqEa4E' },
  { id: '1.2', titulo: 'Monte seu plano em 2 minutos', duracao: '1:56', yt: 'NM9KHOju8pA' },
  { id: '1.3', titulo: 'Bem-vindo ao Método da Aprovação', duracao: '1:08', yt: 'TbkON0MyHFk' },
  { id: '1.4', titulo: 'O Método FARDA: o ciclo da sua semana', duracao: '1:24', yt: 'OhCDxZzruwA' },
  { id: '1.5', titulo: 'O mapa do app: como o menu está organizado', duracao: '1:17', yt: 'Nfgm1l5huFc' },
  { id: '2.1', titulo: 'Coloque o app na tela do seu celular', duracao: '1:55', yt: 'gT3U6Hr9dks' },
  { id: '2.2', titulo: 'Meus concursos e a troca de concurso', duracao: '1:14', yt: 'Iwd12oJ9DKI' },
  { id: '2.3', titulo: 'Ajustes, Meu acesso e Novidades', duracao: '1:43', yt: 'afF0TThPGVI' },
  { id: '3.1', titulo: 'Início: o seu painel do dia', duracao: '1:42', yt: 'PZKZvYU7tsY' },
  { id: '3.2', titulo: 'Cronograma inteligente: a sua semana', duracao: '1:43', yt: 'YQpyWuIcPnI' },
  { id: '3.3', titulo: 'Edital verticalizado: o mapa da prova', duracao: '1:22', yt: 'RHUKLrhglW0' },
  { id: '3.4', titulo: 'Estudar agora: o relógio de horas líquidas', duracao: '1:27', yt: 'zcd1vJA6dCs' },
  { id: '3.5', titulo: 'Apostilas: continue lendo, tópicos, busca e grifos', duracao: '1:34', yt: '5a3HpGeS31I' },
  { id: '3.6', titulo: 'Biblioteca: aulas, áudios, vídeos e PDFs', duracao: '1:19', yt: 'q2YKcjh0uIY' },
  { id: '3.7', titulo: 'Mapas mentais: revise testando a memória', duracao: '1:18', yt: '7bp1Vgy7v2g' },
  { id: '3.8', titulo: 'Revisões programadas: vença a curva do esquecimento', duracao: '1:34', yt: 'jD0LBxLnH9I' },
  { id: '3.9', titulo: 'Questões: treine com a tesoura', duracao: '1:42', yt: '88xEA5lmDNM' },
  { id: '3.10', titulo: 'Caderno de erros: refaça até acertar', duracao: '1:01', yt: 'fO6hgXC3ZvQ' },
  { id: '3.11', titulo: 'Simulados: a prova antes da prova', duracao: '1:23', yt: 'SrL8p919Jgo' },
  { id: '3.12', titulo: 'Flashcards: memorize com repetição espaçada', duracao: '1:32', yt: 'R8ht9HgRPVI' },
  { id: '3.13', titulo: 'Redação e Discursiva: escreva e receba a correção', duracao: '1:18', yt: 'JYs_ZXKC9NE' },
]
