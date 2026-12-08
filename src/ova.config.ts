export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 35,
  slug: "ova-35-ferramentas-manutencao",
  titulo: "Caixa de Ferramentas — Qual usar neste caso?",
  tituloCurto: "Caixa de Ferramentas",
  subtitulo: "Leia o sintoma, escolha a ferramenta certa e confira o cuidado de segurança.",
  disciplina: "Manutenção de Computadores",
  disciplinasVinculadas: ["Manutenção de Computadores", "Segurança do Trabalho"],
  descricao:
    "Cenários de manutenção em que o estudante escolhe a ferramenta ou insumo adequado (multímetro, pasta térmica, pulseira antiestática, chave, pincel, álcool isopropílico, testador de fonte) e recebe a explicação do uso correto e do EPI necessário.",
  objetivos: [
    "Relacionar sintomas de falha à ferramenta de diagnóstico adequada.",
    "Selecionar o insumo correto para cada procedimento de manutenção.",
    "Reconhecer os riscos elétricos e o uso de EPI e ESD.",
    "Justificar a escolha da ferramenta com base na função dela.",
  ],
  publico: 'Estudantes dos cursos de informática',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-35-ferramentas-manutencao",
}
