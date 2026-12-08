import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  Brush,
  Cable,
  Droplet,
  Fan,
  FlaskConical,
  Flashlight,
  Gauge,
  HardDrive,
  PlugZap,
  ShieldCheck,
  Siren,
  Thermometer,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react'

export type Tone =
  | 'rose'
  | 'orange'
  | 'emerald'
  | 'cyan'
  | 'amber'
  | 'violet'
  | 'indigo'
  | 'sky'
  | 'slate'
  | 'teal'
  | 'lime'

type ToneClasses = {
  tile: string
  chip: string
  gradient: string
  dot: string
}

export const TONES: Record<Tone, ToneClasses> = {
  rose: {
    tile: 'bg-rose-100 text-rose-700 ring-rose-200',
    chip: 'bg-rose-50 text-rose-800 ring-rose-200',
    gradient: 'from-rose-600 via-rose-500 to-orange-400',
    dot: 'bg-rose-500',
  },
  orange: {
    tile: 'bg-orange-100 text-orange-700 ring-orange-200',
    chip: 'bg-orange-50 text-orange-800 ring-orange-200',
    gradient: 'from-orange-600 via-amber-500 to-yellow-400',
    dot: 'bg-orange-500',
  },
  emerald: {
    tile: 'bg-emerald-100 text-emerald-700 ring-emerald-200',
    chip: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    gradient: 'from-emerald-600 via-emerald-500 to-teal-400',
    dot: 'bg-emerald-500',
  },
  cyan: {
    tile: 'bg-cyan-100 text-cyan-700 ring-cyan-200',
    chip: 'bg-cyan-50 text-cyan-800 ring-cyan-200',
    gradient: 'from-cyan-600 via-sky-500 to-blue-400',
    dot: 'bg-cyan-500',
  },
  amber: {
    tile: 'bg-amber-100 text-amber-700 ring-amber-200',
    chip: 'bg-amber-50 text-amber-800 ring-amber-200',
    gradient: 'from-amber-600 via-amber-500 to-yellow-400',
    dot: 'bg-amber-500',
  },
  violet: {
    tile: 'bg-violet-100 text-violet-700 ring-violet-200',
    chip: 'bg-violet-50 text-violet-800 ring-violet-200',
    gradient: 'from-violet-600 via-purple-500 to-fuchsia-400',
    dot: 'bg-violet-500',
  },
  indigo: {
    tile: 'bg-indigo-100 text-indigo-700 ring-indigo-200',
    chip: 'bg-indigo-50 text-indigo-800 ring-indigo-200',
    gradient: 'from-indigo-600 via-blue-500 to-sky-400',
    dot: 'bg-indigo-500',
  },
  sky: {
    tile: 'bg-sky-100 text-sky-700 ring-sky-200',
    chip: 'bg-sky-50 text-sky-800 ring-sky-200',
    gradient: 'from-sky-600 via-sky-500 to-cyan-400',
    dot: 'bg-sky-500',
  },
  slate: {
    tile: 'bg-slate-100 text-slate-700 ring-slate-200',
    chip: 'bg-slate-50 text-slate-800 ring-slate-200',
    gradient: 'from-slate-700 via-slate-600 to-slate-400',
    dot: 'bg-slate-500',
  },
  teal: {
    tile: 'bg-teal-100 text-teal-700 ring-teal-200',
    chip: 'bg-teal-50 text-teal-800 ring-teal-200',
    gradient: 'from-teal-600 via-teal-500 to-emerald-400',
    dot: 'bg-teal-500',
  },
  lime: {
    tile: 'bg-lime-100 text-lime-700 ring-lime-200',
    chip: 'bg-lime-50 text-lime-800 ring-lime-200',
    gradient: 'from-lime-600 via-lime-500 to-amber-400',
    dot: 'bg-lime-500',
  },
}

export type Tool = {
  id: string
  nome: string
  icone: LucideIcon
  tone: Tone
  funcao: string
}

export const TOOLS: Tool[] = [
  {
    id: 'multimetro',
    nome: 'Multímetro digital',
    icone: Gauge,
    tone: 'sky',
    funcao: 'Mede tensão, continuidade e resistência.',
  },
  {
    id: 'testador-fonte',
    nome: 'Testador de fonte',
    icone: PlugZap,
    tone: 'violet',
    funcao: 'Acende LEDs de 3,3 V, 5 V e 12 V no conector 24 pinos.',
  },
  {
    id: 'pasta-termica',
    nome: 'Pasta térmica',
    icone: Droplet,
    tone: 'amber',
    funcao: 'Melhora a troca de calor entre CPU e dissipador.',
  },
  {
    id: 'pulseira-esd',
    nome: 'Pulseira antiestática',
    icone: Zap,
    tone: 'emerald',
    funcao: 'Aterrissa o técnico e descarrega a estática do corpo.',
  },
  {
    id: 'chave-phillips',
    nome: 'Chave Phillips',
    icone: Wrench,
    tone: 'slate',
    funcao: 'Solta parafusos cruciformes de gabinete e placa.',
  },
  {
    id: 'pincel-antistatico',
    nome: 'Pincel antiestático',
    icone: Brush,
    tone: 'orange',
    funcao: 'Solta a poeira das aletas sem gerar carga.',
  },
  {
    id: 'aspirador',
    nome: 'Aspirador antiestático',
    icone: Wind,
    tone: 'cyan',
    funcao: 'Suga a poeira do gabinete com baixa estática.',
  },
  {
    id: 'alcool-isopropilico',
    nome: 'Álcool isopropílico',
    icone: FlaskConical,
    tone: 'teal',
    funcao: 'Remove pasta velha e resíduos sem deixar água.',
  },
  {
    id: 'lanterna',
    nome: 'Lanterna LED',
    icone: Flashlight,
    tone: 'lime',
    funcao: 'Ilumina cantos escuros e a pinagem dos conectores.',
  },
  {
    id: 'testador-cabo',
    nome: 'Testador de cabo RJ45',
    icone: Cable,
    tone: 'indigo',
    funcao: 'Confere a ordem dos 8 fios do cabo de rede.',
  },
]

export const TOOL_MAP: Record<string, Tool> = Object.fromEntries(TOOLS.map((tool) => [tool.id, tool]))

export type Scenario = {
  id: string
  curto: string
  titulo: string
  cena: string
  sintoma: string
  icone: LucideIcon
  tone: Tone
  requeridos: string[]
  pista: string
  explicacao: string
  seguranca: string
  alerta?: string
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'nao-liga',
    curto: 'PC não liga',
    titulo: 'PC não liga e há cheiro de queimado',
    cena: 'Gabinete aberto na bancada · LED da placa apagado',
    sintoma:
      'Ao apertar o botão power, nada acontece: nenhum cooler gira e um cheiro forte de queimado sai pela grade da fonte.',
    icone: Siren,
    tone: 'rose',
    requeridos: ['testador-fonte', 'multimetro'],
    pista: 'Diagnostique primeiro a fonte: é ela que entrega as tensões para todo o resto.',
    explicacao:
      'Com o cabo de força desconectado, encaixe o testador de fonte no conector de 24 pinos: os LEDs mostram se as trilhas de 3,3 V, 5 V e 12 V estão presentes. Depois o multímetro confirma a tensão real de cada trilha (tolerância de ±5%) e testa o fusível em continuidade. O cheiro de queimado pede inspeção visual: capacitor estufado ou componente carbonizado significa troca da fonte, nunca um "conserto" improvisado.',
    seguranca:
      'Risco elétrico: mesmo desligada, a fonte guarda carga nos capacitores. Nunca abra a fonte ligada, não toque nos capacitores e prefira substituir a unidade.',
    alerta: 'Cheiro de queimado? Desligue da tomada na hora e não religue o equipamento antes de trocar a fonte.',
  },
  {
    id: 'cpu-quente',
    curto: 'CPU aquecendo',
    titulo: 'CPU esquentando e desligando sozinho',
    cena: 'Dissipador retirado · marcas secas de pasta no processador',
    sintoma:
      'O computador liga, o cooler dispara em rotação máxima e o sistema desliga sozinho depois de alguns minutos de uso.',
    icone: Thermometer,
    tone: 'orange',
    requeridos: ['pasta-termica', 'alcool-isopropilico'],
    pista: 'A troca de calor depende de superfície limpa e de pasta nova.',
    explicacao:
      'Retire o dissipador, limpe a pasta ressecada com álcool isopropílico e um papel que não solte fiapos, e aplique uma porção do tamanho de um grão de arroz no centro da CPU. Ao recolocar o dissipador, aperte os parafusos em cruz para distribuir a pressão por igual. A pasta nova reduz a temperatura e evita o desligamento térmico.',
    seguranca:
      'Desligue o PC e espere o dissipador esfriar antes de tocá-lo. Segure a placa pelas bordas e não force o socket ao encaixar o cooler.',
  },
  {
    id: 'esd-bancada',
    curto: 'ESD na bancada',
    titulo: 'Manutenção preventiva na bancada',
    cena: 'Bancada 1 · placa-mãe sobre tapete antiestático',
    sintoma:
      'Você vai trocar a memória RAM e limpar os contatos da placa-mãe na bancada antes de qualquer outro atendimento.',
    icone: ShieldCheck,
    tone: 'emerald',
    requeridos: ['pulseira-esd'],
    pista: 'Antes de tocar em qualquer componente: aterre você mesmo.',
    explicacao:
      'Coloque a pulseira antiestática no punho e prenda o clipe na mesma referência de terra do equipamento (gabinete metálico ou ponto de aterramento da bancada). O resistor de 1 MΩ da pulseira escoa a carga do seu corpo aos poucos, sem risco de choque. O tapete antiestático completa a proteção: a placa fica apoiada numa superfície que não acumula carga.',
    seguranca:
      'ESD: uma descarga que você nem sente (a partir de 100 V) já danifica chips. Nunca use a pulseira solta nem presa em superfícies pintadas.',
  },
  {
    id: 'poeira',
    curto: 'Poeira no gabinete',
    titulo: 'Gabinete com muita poeira',
    cena: 'Gabinete ATX com as aletas do dissipador cobertas de poeira',
    sintoma:
      'As ventoinhas estão barulhentas, o ar sai fraco pela grade e as temperaturas subiram depois de meses sem limpeza.',
    icone: Fan,
    tone: 'cyan',
    requeridos: ['pincel-antistatico', 'aspirador'],
    pista: 'Primeiro solte a poeira, depois sugue — sem espalhar pela sala.',
    explicacao:
      'O pincel antiestático solta a poeira das aletas do dissipador, das ventoinhas e dos slots, enquanto o aspirador antiestático suga o material levantado. Trabalhe com o gabinete desligado e a fonte fora da tomada, segurando as ventoinhas para que não girem. Evite ar comprimido de oficina: ele empurra a poeira para dentro e ainda cria umidade.',
    seguranca:
      'Não use aspirador doméstico: o atrito do bico plástico gera estática. Nunca gire as ventoinhas com jato de ar, pois o motor funciona como gerador.',
  },
  {
    id: 'parafusos',
    curto: 'Parafusos soltos',
    titulo: 'Parafusos soltos e placa balançando',
    cena: 'Placa-mãe presa com dois parafusos · os demais soltos',
    sintoma:
      'O gabinete faz barulho ao mover o PC e a placa-mãe balança quando você conecta um cabo USB na parte de trás.',
    icone: Wrench,
    tone: 'amber',
    requeridos: ['chave-phillips'],
    pista: 'Parafusos de gabinete e de placa são cruciformes: use a chave certa.',
    explicacao:
      'Use a chave Phillips nº 2 do tamanho certo para soltar e recolocar os parafusos da placa-mãe. Aperte em cruz (na diagonal) para assentar a placa sem forçar os espaçadores, e pare quando sentir resistência: parafuso apertado demais trinca a placa. Confira também os parafusos dos drives e das tampas laterais.',
    seguranca:
      'Desligue o equipamento e retire o cabo de força antes de mexer nos parafusos. Chave de tamanho errado "espana" a cabeça e pode escapar para dentro da placa.',
  },
  {
    id: 'tensoes',
    curto: 'Tensões suspeitas',
    titulo: 'Fonte com tensões suspeitas',
    cena: 'Conector de 24 pinos acessível · fonte ligada na bancada',
    sintoma:
      'O PC liga, mas reinicia ao abrir jogos e o HD faz um clique estranho. Você desconfia de tensões fora da faixa.',
    icone: Activity,
    tone: 'violet',
    requeridos: ['multimetro'],
    pista: 'Aqui você precisa medir valores reais, não apenas saber se há energia.',
    explicacao:
      'Meça as trilhas principais com o multímetro em corrente contínua: 12 V (fio amarelo), 5 V (vermelho) e 3,3 V (laranja), com a fonte em carga. Valores fora de ±5% (por exemplo, 10,8 V em vez de 12 V) indicam fonte desgastada. Meça também a continuidade dos cabos e confira o conector de 4/8 pinos da CPU.',
    seguranca:
      'Nunca abra a fonte ligada nem toque na placa interna: os capacitores continuam carregados. Se as tensões estiverem fora da faixa, troque a fonte em vez de "ajustar" potenciômetros.',
  },
  {
    id: 'cabo-rede',
    curto: 'Cabo sem sinal',
    titulo: 'Cabo de rede sem sinal',
    cena: 'Cabo Cat6 na bancada · conector RJ45 em análise',
    sintoma:
      'O computador mostra "cabo desconectado" mesmo com o plugue encaixado no switch. O cabo foi crimpado ontem pelo colega.',
    icone: Cable,
    tone: 'indigo',
    requeridos: ['testador-cabo'],
    pista: 'O problema pode estar na ordem dos fios ou num pino mal crimpado.',
    explicacao:
      'Encaixe cada ponta do cabo no testador RJ45 e observe a sequência de LEDs: ela deve acender de 1 a 8 nos dois lados, na mesma ordem (padrão T568B). LED apagado ou fora de ordem indica fio rompido ou crimpagem malfeita. Refazer o conector com o alicate de crimpar e repetir o teste resolve a maioria dos casos.',
    seguranca:
      'Desconecte o cabo do switch e do PC antes de testar. Não dobre o cabo em ângulo reto nem pise nele: a quebra do cobre só aparece depois.',
  },
  {
    id: 'troca-disco',
    curto: 'Troca de HD/SSD',
    titulo: 'Troca de HD/SSD',
    cena: 'Baia de 3,5" aberta · SSD SATA pronto para instalar',
    sintoma:
      'O disco antigo está com setores defeituosos e precisa ser trocado por um SSD novo, sem perder os dados do usuário.',
    icone: HardDrive,
    tone: 'sky',
    requeridos: ['chave-phillips', 'pulseira-esd'],
    pista: 'São dois cuidados: soltar o drive e proteger a eletrônica dele.',
    explicacao:
      'Desligue o PC, retire o cabo de força e coloque a pulseira antiestática antes de abrir o gabinete. Com a chave Phillips, solte os parafusos laterais do drive, desconecte os cabos SATA de dados e de energia e instale o SSD na mesma baia. Segure o drive pelas bordas, nunca pelos contatos, e clone ou reinstale o sistema antes de descartar o disco antigo.',
    seguranca:
      'ESD: uma descarga no conector pode queimar a controladora do SSD. Evite também tocar nos contatos dourados com os dedos.',
  },
]

export const SCENARIO_MAP: Record<string, Scenario> = Object.fromEntries(SCENARIOS.map((item) => [item.id, item]))

export type QuizQuestion = {
  pergunta: string
  opcoes: string[]
  correta: number
  explicacao: string
}

export const QUIZ: QuizQuestion[] = [
  {
    pergunta: 'Para que serve a pulseira antiestática antes de tocar nas placas?',
    opcoes: [
      'Para descarregar a eletricidade estática do corpo e proteger os componentes',
      'Para aumentar a velocidade da memória RAM',
      'Para substituir a necessidade de desligar o computador',
    ],
    correta: 0,
    explicacao:
      'A pulseira aterrada escoa a estática do seu corpo. Ela não alimenta nem acelera nada — só protege chips sensíveis.',
  },
  {
    pergunta: 'Qual ferramenta mede a tensão de 12 V entregue pela fonte?',
    opcoes: ['Testador de cabo RJ45', 'Multímetro digital', 'Pincel antiestático'],
    correta: 1,
    explicacao: 'O multímetro, em corrente contínua, mostra a tensão real da trilha de 12 V (fio amarelo).',
  },
  {
    pergunta: 'O que fazer antes de abrir uma fonte de alimentação?',
    opcoes: [
      'Abrir com a fonte ligada para ver os LEDs internos',
      'Desligar da tomada e aguardar a descarga dos capacitores',
      'Usar apenas o aspirador para tirar a poeira',
    ],
    correta: 1,
    explicacao:
      'Os capacitores guardam carga mesmo desligados. Desligue, espere e prefira trocar a fonte em vez de abri-la.',
  },
]

export type SafetyRule = {
  icone: LucideIcon
  titulo: string
  texto: string
}

export const REGRAS: SafetyRule[] = [
  {
    icone: Zap,
    titulo: 'Aterre você primeiro',
    texto: 'Pulseira antiestática no punho e clipe no terra antes de tocar em qualquer placa.',
  },
  {
    icone: ShieldCheck,
    titulo: 'Desligue de verdade',
    texto: 'Retire o cabo de força da tomada e espere o dissipador esfriar.',
  },
  {
    icone: Siren,
    titulo: 'Não abra a fonte',
    texto: 'Capacitores guardam carga mesmo desligada. Troque a unidade em vez de abri-la.',
  },
  {
    icone: Wind,
    titulo: 'Limpeza sem estática',
    texto: 'Pincel e aspirador antiestáticos; nada de aspirador doméstico ou jato de ar nas ventoinhas.',
  },
  {
    icone: Thermometer,
    titulo: 'EPI básico',
    texto: 'Óculos de proteção ao limpar e luvas quando houver peças cortantes.',
  },
]
