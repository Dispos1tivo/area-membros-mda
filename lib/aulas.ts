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
]
