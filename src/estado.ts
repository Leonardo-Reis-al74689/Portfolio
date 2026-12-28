import { create } from 'zustand';

/** As áreas do 4ALL Care: uma por porta. */
export const AREAS = [
  ['Saúde', 'Pressão arterial, glicemia, sono, quedas e outras métricas de cada paciente, de 7 dias a um ano, com alertas por gravidade.'],
  ['Pessoas', 'Pacientes, cuidadores, médicos e hospitais, com pesquisa. A lista de cuidadores sai em Excel ou PDF.'],
  ['Clínica', 'Fichas médicas, medicações, prescrições, consultas e reuniões.'],
  ['Tarefas', 'Tarefas com prioridade de 1 a 10, com as atrasadas e as concluídas à vista, e os eventos.'],
  ['Mensagens', 'Conversas privadas e grupos, com nome e imagem.'],
  ['Relatórios', 'Gráficos de saúde, da área médica e da comunicação, que se exportam para Excel.'],
];
export const SPRINT = [
  ['Rascunho', 'O sprint ganha nome, datas e objetivo.'], ['Planeamento', 'A equipa escolhe as tarefas e estima os pontos.'],
  ['Ativo', 'Reuniões de 15 minutos e burndown atualizado todos os dias.'], ['Revisão', 'Mostra-se o trabalho feito.'], ['Concluído', 'A retrospetiva fecha o sprint.'],
];
export const TAREFA = ['Pendente', 'Em progresso', 'Concluída'];
export interface Nota { id: number; nome: string; estado: number }

interface Estado {
  area: number; sprint: number; notas: Nota[];
  setArea: (n: number) => void; setSprint: (n: number) => void; cria: (nome: string) => void; avanca: (id: number) => void;
}
export const useEstado = create<Estado>(set => ({
  area: 0, sprint: 1,
  notas: [{ id: 1, nome: 'Rever o modo escuro', estado: 0 }, { id: 2, nome: 'Testar a API', estado: 1 }, { id: 3, nome: 'Validar o token', estado: 2 }, { id: 4, nome: 'Limitar pedidos', estado: 2 }],
  setArea: area => set({ area }),
  setSprint: sprint => set({ sprint }),
  cria: nome => set(s => ({ notas: [...s.notas, { id: Date.now(), nome, estado: 0 }].slice(-6) })),
  avanca: id => set(s => ({ notas: s.notas.map(n => (n.id === id ? { ...n, estado: (n.estado + 1) % 3 } : n)) })),
}));
