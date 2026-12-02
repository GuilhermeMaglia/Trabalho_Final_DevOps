
//
// LABORATÓRIO SONARQUBE
// Problemas intencionais de qualidade de código
//
// Este arquivo é apenas para análise estática.
// Não deve ser utilizado na aplicação em produção.
//

// EXEMPLO 1 - Variável declarada e nunca utilizada
function cadastrarAluno(nome) {
    const mensagem = "Aluno cadastrado";
    return nome;
}

// EXEMPLO 2 - Comparação não estrita
function verificarIdade(idade) {
    if (idade == "18") {
        return "Maior de idade";
    }
    return "Idade diferente de 18";
}

// EXEMPLO 3 - Código duplicado
function calcularNotaAluno1(nota1, nota2) {
    const soma = nota1 + nota2;
    const media = soma / 2;

    if (media >= 7) {
        return "Aprovado";
    } else {
        return "Reprovado";
    }
}

function calcularNotaAluno2(nota1, nota2) {
    const soma = nota1 + nota2;
    const media = soma / 2;

    if (media >= 7) {
        return "Aprovado";
    } else {
        return "Reprovado";
    }
}

// EXEMPLO 4 - Condicionais aninhadas
function verificarMatricula(aluno) {
    if (aluno) {
        if (aluno.ativo) {
            if (aluno.documentos) {
                if (aluno.pagamento) {
                    return "Matrícula autorizada";
                }
            }
        }
    }

    return "Matrícula não autorizada";
}

// EXEMPLO 5 - Credencial fixa no código
// SENHA FICTÍCIA: NÃO UTILIZAR EM SISTEMAS REAIS
function autenticarUsuario(usuario, senha) {
    const senhaAdmin = "Admin123456!";

    if (usuario === "admin" && senha === senhaAdmin) {
        return true;
    }

    return false;
}

// EXEMPLO 6 - Uso de eval()
// EXEMPLO 6 - Evitando eval()
function executarExpressao(expressao) {
  if (typeof expressao !== 'string') {
    throw new TypeError('A expressão deve ser uma string');
  }

  const limpa = expressao.trim();
  const match = limpa.match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)$/);

  if (!match) {
    throw new Error('Expressão não permitida');
  }

  const a = Number(match[1]);
  const operador = match[2];
  const b = Number(match[3]);

  switch (operador) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      if (b === 0) {
        throw new Error('Divisão por zero');
      }
      return a / b;
    default:
      throw new Error('Operador inválido');
  }
}