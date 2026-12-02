'use strict';

function validateAluno(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return 'Informe os dados do aluno.';
  }
  const nome = typeof input.nome === 'string' ? input.nome.trim() : '';
  const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : '';
  const curso = typeof input.curso === 'string' ? input.curso.trim() : '';
  if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^.\s@]+$/.test(email)) {
  return 'Informe um e-mail válido.';
}
}

function normalizeAluno(input) {
  return {
    nome: input.nome.trim(),
    email: input.email.trim().toLowerCase(),
    curso: input.curso.trim()
  };
}

module.exports = { validateAluno, normalizeAluno };
