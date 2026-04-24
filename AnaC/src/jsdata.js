// ============================================================
// data.js — Dados da aplicação e log de auditoria
// ============================================================

// Usuários cadastrados (simula banco de dados em memória)
const USERS = [
    { email: 'aluno@ifg.edu.br',  pass: '123456',   name: 'Aluno IFG',     role: 'aluno' },
    { email: 'admin@ifg.edu.br',  pass: 'admin123',  name: 'Prof. Daniel',  role: 'admin' }
];

// Log de auditoria — ação, usuário, data/hora
let logEntries = [
    { ts: '24/04 14:32', user: 'aluno@ifg.edu.br',  action: 'Revisou deck "Java EE" — 20 cards',       type: 'study' },
    { ts: '24/04 12:10', user: 'aluno@ifg.edu.br',  action: 'Marcou tarefa "Estudar MVC" como concluída', type: 'plan'  },
    { ts: '24/04 10:05', user: 'aluno@ifg.edu.br',  action: 'Login realizado com sucesso',              type: 'auth'  },
    { ts: '23/04 18:22', user: 'admin@ifg.edu.br',  action: 'Acessou painel de auditoria',             type: 'auth'  },
    { ts: '23/04 15:00', user: 'aluno@ifg.edu.br',  action: 'Revisou deck "SQL" — 15 cards',           type: 'study' },
];

// Registra uma nova ação no log
function addLog(user, action, type) {
    const now = new Date();
    const day = now.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    logEntries.unshift({ ts: `${day} ${time}`, user: user || 'anônimo', action, type });
}

// Decks de flashcards por matéria
const javaCards = [
    { q: 'O que é Java EE?', a: 'Plataforma para desenvolvimento de aplicações empresariais baseada em Java, com specs como EJB, JPA, JAX-RS.' },
    { q: 'O que é um Servlet?', a: 'Componente Java que processa requisições HTTP no lado do servidor, geralmente retornando HTML ou JSON.' },
    { q: 'Diferença entre @GET e @POST no JAX-RS?', a: '@GET recupera recursos sem efeitos colaterais; @POST cria ou submete recursos com corpo na requisição.' },
];

const sqlCards = [
    { q: 'O que é uma JOIN em SQL?', a: 'Operação que combina linhas de duas ou mais tabelas com base em uma coluna relacionada.' },
    { q: 'Diferença entre INNER JOIN e LEFT JOIN?', a: 'INNER retorna apenas registros com correspondência em ambas as tabelas; LEFT retorna todos da tabela esquerda, mesmo sem par.' },
];

const htmlCards = [
    { q: 'O que é o DOM?', a: 'Document Object Model — representação em árvore dos elementos HTML que pode ser manipulada via JavaScript.' },
    { q: 'Diferença entre display:flex e display:grid?', a: 'Flex é unidimensional (linha ou coluna); Grid é bidimensional (linhas e colunas ao mesmo tempo).' },
];

const redesCards = [
    { q: 'O que é o modelo OSI?', a: 'Modelo de referência com 7 camadas para comunicação em rede: física, enlace, rede, transporte, sessão, apresentação e aplicação.' },
    { q: 'Diferença entre TCP e UDP?', a: 'TCP é orientado à conexão e garante entrega dos pacotes; UDP é mais rápido, sem garantia — usado em streaming e jogos.' },
];

const jaxCards = [
    { q: 'O que é REST?', a: 'Estilo arquitetural para sistemas distribuídos baseado em recursos, verbos HTTP e representação (JSON/XML).' },
    { q: 'O que faz @Path no JAX-RS?', a: 'Define o caminho URI para um recurso ou método, mapeando a URL para a classe ou método Java correspondente.' },
    { q: 'O que é um DTO?', a: 'Data Transfer Object — objeto usado para transferir dados entre camadas sem expor a entidade persistida no banco.' },
];

const mvcCards = [
    { q: 'O que é o padrão MVC?', a: 'Model-View-Controller: separa dados (Model), interface (View) e lógica de controle (Controller).' },
    { q: 'O que é um DAO?', a: 'Data Access Object — camada que centraliza o acesso a dados, isolando a lógica de persistência do restante da aplicação.' },
    { q: 'O que é um Business Object (BO)?', a: 'Objeto que encapsula as regras de negócio, validações e lógica de domínio da aplicação.' },
];

// Tarefas do planner
let tasks = [
    { id: 1, text: 'Estudar MVC e DAO',              subject: 'Java EE',          time: '09:00', done: true  },
    { id: 2, text: 'Revisar flashcards de SQL',       subject: 'Banco de Dados',   time: '10:30', done: true  },
    { id: 3, text: 'Implementar endpoints JAX-RS',    subject: 'Programação Web',  time: '14:00', done: false },
    { id: 4, text: 'Leitura cap. 4 — Quarkus',        subject: 'Java EE',          time: '16:00', done: false },
    { id: 5, text: 'Estudar modelo OSI',              subject: 'Redes',            time: '19:00', done: false },
];