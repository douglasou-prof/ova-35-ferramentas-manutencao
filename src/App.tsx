import { useCallback, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  Eraser,
  Lightbulb,
  ListChecks,
  MousePointerClick,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wrench,
  X,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { QUIZ, REGRAS, SCENARIOS, TONES, TOOLS, TOOL_MAP } from './components/data'
import { ovaConfig } from './ova.config'

const TOTAL = SCENARIOS.length

function nomes(ids: string[]) {
  return ids.map((id) => TOOL_MAP[id]?.nome ?? id).join(' + ')
}

type RelatorioItem = {
  ferramentas: string[]
  correto: boolean
  primeira: boolean
  tentativas: number
}

export default function App() {
  const [indice, setIndice] = useState(0)
  const [selecionados, setSelecionados] = useState<string[]>([])
  const [resultado, setResultado] = useState<'correct' | 'wrong' | null>(null)
  const [relatorio, setRelatorio] = useState<Record<string, RelatorioItem>>({})
  const [quiz, setQuiz] = useState<(number | null)[]>([null, null, null])
  const [quizConferido, setQuizConferido] = useState(false)
  const cartaoRef = useRef<HTMLDivElement>(null)

  const atual = SCENARIOS[indice]
  const tone = TONES[atual.tone]
  const ultimo = indice === TOTAL - 1

  const resolvidos = Object.keys(relatorio).length
  const completo = resolvidos === TOTAL
  const primeiraCorreta = Object.values(relatorio).filter((item) => item.primeira).length

  const acertosQuiz = useMemo(
    () => QUIZ.reduce((total, pergunta, i) => (quiz[i] === pergunta.correta ? total + 1 : total), 0),
    [quiz],
  )

  const score = (completo ? 20 : 0) + (quizConferido ? acertosQuiz * 10 : 0)

  const irPara = useCallback((destino: number) => {
    setIndice(Math.max(0, Math.min(TOTAL - 1, destino)))
    setSelecionados([])
    setResultado(null)
  }, [])

  const alternar = (id: string) => {
    if (resultado) return
    setSelecionados((anterior) => {
      if (anterior.includes(id)) return anterior.filter((item) => item !== id)
      if (anterior.length >= atual.requeridos.length) return anterior
      return [...anterior, id]
    })
  }

  const limpar = () => {
    if (resultado) return
    setSelecionados([])
  }

  const confirmar = () => {
    if (resultado || selecionados.length !== atual.requeridos.length) return
    const correto =
      selecionados.length === atual.requeridos.length &&
      atual.requeridos.every((id) => selecionados.includes(id))
    setResultado(correto ? 'correct' : 'wrong')
    setRelatorio((anterior) => {
      const existente = anterior[atual.id]
      return {
        ...anterior,
        [atual.id]: {
          ferramentas: [...selecionados],
          correto,
          primeira: existente ? existente.primeira : correto,
          tentativas: (existente?.tentativas ?? 0) + 1,
        },
      }
    })
  }

  const proximo = () => {
    if (!ultimo) {
      irPara(indice + 1)
      cartaoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const refazer = () => {
    setSelecionados([])
    setResultado(null)
  }

  const reiniciar = () => {
    setIndice(0)
    setSelecionados([])
    setResultado(null)
    setRelatorio({})
    setQuiz([null, null, null])
    setQuizConferido(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const escolherQuiz = (pergunta: number, opcao: number) => {
    if (quizConferido) return
    setQuiz((anterior) => anterior.map((valor, i) => (i === pergunta ? opcao : valor)))
  }

  const quizCompleto = quiz.every((valor) => valor !== null)
  const registro = relatorio[atual.id]

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">Manutenção de Computadores · Bancada virtual</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={50} />
          <span className="chip bg-slate-100 text-slate-700">
            <ListChecks size={13} aria-hidden="true" /> {resolvidos}/{TOTAL} casos
          </span>
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      <Card className="mb-4">
        <div className="grid gap-3 sm:grid-cols-[220px_1fr] sm:items-center">
          <Progress value={resolvidos} max={TOTAL} label="Casos resolvidos" />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Atalhos para os casos da bancada">
            {SCENARIOS.map((cenario, i) => {
              const item = relatorio[cenario.id]
              const ativo = i === indice
              const estilo = ativo
                ? 'border-brand-500 bg-brand-600 text-white shadow-lift'
                : item
                  ? item.correto
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    : 'border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:bg-brand-50'
              return (
                <button
                  key={cenario.id}
                  type="button"
                  onClick={() => irPara(i)}
                  aria-current={ativo ? 'step' : undefined}
                  aria-label={`Caso ${i + 1}: ${cenario.curto}${
                    item ? (item.correto ? ' — resolvido corretamente' : ' — revisar') : ' — pendente'
                  }`}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-extrabold transition ${estilo}`}
                >
                  {item ? (
                    item.correto ? (
                      <Check size={13} aria-hidden="true" />
                    ) : (
                      <X size={13} aria-hidden="true" />
                    )
                  ) : (
                    <span className="text-[11px] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  )}
                  <span className="hidden sm:inline">{cenario.curto}</span>
                  <span className="sm:hidden">{String(i + 1).padStart(2, '0')}</span>
                </button>
              )
            })}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <div className="min-w-0 space-y-4">
          <div ref={cartaoRef} className="scroll-mt-24">
            <Card className="overflow-hidden !p-0">
              <div className={`relative h-40 overflow-hidden bg-gradient-to-br sm:h-56 ${tone.gradient}`}>
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.95) 1px, transparent 0)',
                    backgroundSize: '18px 18px',
                  }}
                  aria-hidden="true"
                />
                <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/15" aria-hidden="true" />
                <div className="absolute -bottom-14 left-24 h-32 w-32 rounded-full bg-white/10" aria-hidden="true" />

                <span className="absolute left-3 top-3 rounded-full bg-slate-900/35 px-3 py-1 text-[11px] font-extrabold text-white ring-1 ring-white/30 backdrop-blur">
                  Caso {String(indice + 1).padStart(2, '0')} de {String(TOTAL).padStart(2, '0')}
                </span>
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold text-slate-800 shadow-sm">
                  <Wrench size={12} aria-hidden="true" /> {atual.requeridos.length}{' '}
                  {atual.requeridos.length === 1 ? 'item' : 'itens'}
                </span>

                <div className="absolute inset-x-3 bottom-3 flex items-end gap-3">
                  <span
                    className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white text-slate-900 shadow-lift ring-4 ring-white/40 sm:h-20 sm:w-20"
                    aria-hidden="true"
                  >
                    <atual.icone size={34} strokeWidth={1.6} className="sm:hidden" />
                    <atual.icone size={44} strokeWidth={1.6} className="hidden sm:block" />
                  </span>
                  <div className="min-w-0 pb-0.5 text-white">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                      Foto ilustrativa
                    </p>
                    <p className="max-w-[13rem] text-xs font-extrabold leading-snug sm:max-w-[22rem] sm:text-sm">
                      {atual.cena}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`chip ring-1 ${tone.chip}`}
                  >
                    <Sparkles size={12} aria-hidden="true" /> Diagnóstico
                  </span>
                  {registro ? (
                    <span
                      className={`chip ${
                        registro.correto
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {registro.correto ? (
                        <CheckCircle2 size={12} aria-hidden="true" />
                      ) : (
                        <AlertTriangle size={12} aria-hidden="true" />
                      )}
                      {registro.correto ? 'Já resolvido' : 'Revisar este caso'}
                    </span>
                  ) : null}
                  <span className="ml-auto text-[11px] font-bold text-slate-400">
                    {indice + 1} / {TOTAL}
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-black leading-tight text-slate-900 sm:text-xl">{atual.titulo}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{atual.sintoma}</p>

                <div className="mt-3">
                  <Hint>
                    <span className="inline-flex items-start gap-1.5">
                      <Lightbulb size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {atual.pista}
                    </span>
                  </Hint>
                </div>

                {atual.alerta ? (
                  <div className="mt-2 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-900">
                    <ShieldAlert size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{atual.alerta}</span>
                  </div>
                ) : null}
              </div>
            </Card>
          </div>

          <Card>
            <SectionTitle
              icon={<Wrench size={18} />}
              title="Escolha na caixa de ferramentas"
              hint={`Selecione ${atual.requeridos.length} ${
                atual.requeridos.length === 1 ? 'item' : 'itens'
              } e confirme a escolha`}
            />

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label="Ferramentas e insumos disponíveis">
              {TOOLS.map((tool) => {
                const marcado = selecionados.includes(tool.id)
                const correto = resultado ? atual.requeridos.includes(tool.id) : false
                const estilo = resultado
                  ? correto
                    ? 'border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200'
                    : marcado
                      ? 'border-rose-400 bg-rose-50 ring-2 ring-rose-200'
                      : 'border-slate-200 bg-white opacity-50'
                  : marcado
                    ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-200 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/60'
                const ferramentaTone = TONES[tool.tone]
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => alternar(tool.id)}
                    aria-pressed={marcado}
                    aria-label={`${marcado ? 'Remover' : 'Selecionar'} ${tool.nome}`}
                    disabled={resultado !== null}
                    className={`relative flex min-h-[112px] flex-col gap-1.5 rounded-xl border p-2.5 text-left transition disabled:cursor-default sm:min-h-[120px] sm:p-3 ${estilo}`}
                  >
                    <span className={`grid h-9 w-9 place-items-center rounded-lg ring-1 ${ferramentaTone.tile}`}>
                      <tool.icone size={19} aria-hidden="true" />
                    </span>
                    <span className="break-words text-xs font-extrabold leading-tight text-slate-900">
                      {tool.nome}
                    </span>
                    <span className="text-[10px] leading-snug text-slate-500">{tool.funcao}</span>

                    {resultado ? (
                      correto ? (
                        <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-emerald-600 text-white">
                          <Check size={12} aria-hidden="true" />
                        </span>
                      ) : marcado ? (
                        <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-rose-600 text-white">
                          <X size={12} aria-hidden="true" />
                        </span>
                      ) : null
                    ) : marcado ? (
                      <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white">
                        <Check size={12} aria-hidden="true" />
                      </span>
                    ) : null}
                  </button>
                )
              })}
            </div>

            {resultado === null ? (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <PrimaryButton
                  onClick={confirmar}
                  disabled={selecionados.length !== atual.requeridos.length}
                  aria-label="Conferir a escolha de ferramentas"
                >
                  <CheckCircle2 size={16} aria-hidden="true" /> Conferir escolha
                </PrimaryButton>
                <GhostButton onClick={limpar} disabled={selecionados.length === 0}>
                  <Eraser size={15} aria-hidden="true" /> Limpar
                </GhostButton>
                <span className="text-[11px] font-bold text-slate-500" aria-live="polite">
                  {selecionados.length} de {atual.requeridos.length} selecionados
                  {selecionados.length === atual.requeridos.length ? ' · pronto para conferir' : ''}
                </span>
              </div>
            ) : null}

            {resultado === 'correct' ? (
              <div className="mt-3">
                <Feedback status="correct" title="Escolha certeira!">
                  <p>{atual.explicacao}</p>
                  <div className="mt-2 rounded-lg border border-emerald-200 bg-white/70 p-2.5 text-xs">
                    <p className="flex items-center gap-1.5 font-extrabold text-emerald-900">
                      <ShieldCheck size={14} aria-hidden="true" /> Cuidado recomendado
                    </p>
                    <p className="mt-0.5 leading-relaxed text-emerald-900/90">{atual.seguranca}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <PrimaryButton onClick={proximo}>
                      {ultimo ? 'Ir para o quiz' : 'Próximo caso'} <ArrowRight size={15} aria-hidden="true" />
                    </PrimaryButton>
                    <GhostButton onClick={refazer}>
                      <RotateCcw size={15} aria-hidden="true" /> Refazer este caso
                    </GhostButton>
                  </div>
                </Feedback>
              </div>
            ) : null}

            {resultado === 'wrong' ? (
              <div className="mt-3">
                <Feedback status="wrong" title="Essa combinação não resolve o caso">
                  <p>
                    Você escolheu <strong>{nomes(selecionados)}</strong>. Para este sintoma, o kit correto é{' '}
                    <strong>{nomes(atual.requeridos)}</strong>.
                  </p>
                  <p className="mt-1.5">{atual.explicacao}</p>
                  <div className="mt-2 rounded-lg border border-rose-200 bg-white/70 p-2.5 text-xs">
                    <p className="flex items-center gap-1.5 font-extrabold text-rose-900">
                      <ShieldAlert size={14} aria-hidden="true" /> Cuidado recomendado
                    </p>
                    <p className="mt-0.5 leading-relaxed text-rose-900/90">{atual.seguranca}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <PrimaryButton onClick={refazer}>
                      <RotateCcw size={15} aria-hidden="true" /> Tentar de novo
                    </PrimaryButton>
                    <GhostButton onClick={proximo}>
                      {ultimo ? 'Ir para o quiz' : 'Seguir para o próximo'} <ArrowRight size={15} aria-hidden="true" />
                    </GhostButton>
                  </div>
                </Feedback>
              </div>
            ) : null}
          </Card>

          <div id="quiz" className="scroll-mt-24">
            <Card>
              <SectionTitle
                icon={<Trophy size={18} />}
                title="Quiz da bancada"
                hint="3 perguntas · 10 pontos por acerto"
              />
              {!completo ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-4 text-center">
                  <p className="text-sm font-extrabold text-slate-700">Quiz bloqueado</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    Resolva os {TOTAL} casos para liberar as três perguntas. Faltam {TOTAL - resolvidos}.
                  </p>
                  <div className="mx-auto mt-3 max-w-xs">
                    <Progress value={resolvidos} max={TOTAL} label="Casos resolvidos" />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {QUIZ.map((pergunta, i) => (
                    <fieldset key={pergunta.pergunta}>
                      <legend className="text-sm font-extrabold text-slate-800">
                        {i + 1}. {pergunta.pergunta}
                      </legend>
                      <div className="mt-2 grid gap-1.5">
                        {pergunta.opcoes.map((opcao, o) => {
                          const marcada = quiz[i] === o
                          const certa = pergunta.correta === o
                          const estilo = quizConferido
                            ? certa
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                              : marcada
                                ? 'border-rose-300 bg-rose-50 text-rose-800'
                                : 'border-slate-200 bg-white text-slate-500'
                            : marcada
                              ? 'border-brand-400 bg-brand-50 text-brand-800'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200 hover:bg-brand-50/60'
                          return (
                            <button
                              key={opcao}
                              type="button"
                              onClick={() => escolherQuiz(i, o)}
                              aria-pressed={marcada}
                              disabled={quizConferido}
                              className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs font-bold transition disabled:cursor-default ${estilo}`}
                            >
                              <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full border border-current text-[10px]">
                                {quizConferido && certa ? (
                                  <Check size={12} aria-hidden="true" />
                                ) : quizConferido && marcada ? (
                                  <X size={12} aria-hidden="true" />
                                ) : (
                                  String.fromCharCode(65 + o)
                                )}
                              </span>
                              <span className="min-w-0 break-words">{opcao}</span>
                            </button>
                          )
                        })}
                      </div>
                      {quizConferido ? (
                        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">{pergunta.explicacao}</p>
                      ) : null}
                    </fieldset>
                  ))}

                  {!quizConferido ? (
                    <PrimaryButton
                      onClick={() => setQuizConferido(true)}
                      disabled={!quizCompleto}
                      className="w-full"
                    >
                      <CheckCircle2 size={16} aria-hidden="true" /> Conferir respostas
                    </PrimaryButton>
                  ) : (
                    <Feedback
                      status={acertosQuiz === QUIZ.length ? 'correct' : acertosQuiz >= 2 ? 'info' : 'wrong'}
                      title={`Resultado final: ${score} de 50 pontos`}
                    >
                      <p>
                        Você completou os {TOTAL} casos ({completo ? 20 : 0} pontos) e acertou {acertosQuiz} de{' '}
                        {QUIZ.length} no quiz ({acertosQuiz * 10} pontos).
                      </p>
                      <p className="mt-1">
                        {acertosQuiz === QUIZ.length
                          ? 'Técnico de bancada nível avançado: ferramenta certa, EPI em dia e fonte intacta.'
                          : acertosQuiz >= 2
                            ? 'Bom trabalho! Revise as regras de segurança e tente novamente para fechar os 50.'
                            : 'Vale revisar o painel "Segurança primeiro" e refazer o desafio.'}
                      </p>
                      <div className="mt-3">
                        <RestartButton onClick={reiniciar} />
                      </div>
                    </Feedback>
                  )}
                </div>
              )}
            </Card>
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          <Card className="!border-amber-200 !bg-amber-50/50">
            <SectionTitle
              icon={<ShieldAlert size={18} />}
              title="Segurança primeiro"
              hint="EPI, ESD e risco elétrico em cada bancada"
            />
            <ul className="space-y-2.5">
              {REGRAS.map((regra) => (
                <li key={regra.titulo} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-amber-700 ring-1 ring-amber-200">
                    <regra.icone size={15} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-extrabold text-slate-900">{regra.titulo}</span>
                    <span className="block text-[11px] leading-relaxed text-slate-600">{regra.texto}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-3">
              <p className="flex items-center gap-1.5 text-xs font-extrabold text-rose-900">
                <AlertTriangle size={14} aria-hidden="true" /> A fonte guarda carga
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-rose-900/90">
                Mesmo desligada da tomada, a fonte de alimentação mantém tensão nos capacitores. Nunca abra a fonte
                ligada nem toque na placa interna.
              </p>
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={<ClipboardList size={18} />}
              title="Relatório da bancada"
              hint="Cenário, escolha e resultado de cada caso"
            />
            {resolvidos === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-5 text-center">
                <MousePointerClick size={22} className="mx-auto text-slate-400" aria-hidden="true" />
                <p className="mt-1.5 text-xs font-bold text-slate-600">Nenhum caso registrado ainda.</p>
                <p className="mt-0.5 text-[11px] text-slate-500">Monte o kit e clique em "Conferir escolha".</p>
              </div>
            ) : (
              <ol className="space-y-2">
                {SCENARIOS.map((cenario, i) =>
                  relatorio[cenario.id] ? (
                    <li
                      key={cenario.id}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2"
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-[11px] font-black text-slate-600">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-extrabold leading-tight text-slate-900">{cenario.curto}</p>
                        <p className="mt-0.5 break-words text-[11px] leading-snug text-slate-500">
                          {nomes(relatorio[cenario.id].ferramentas)}
                        </p>
                      </div>
                      <span
                        className={`chip shrink-0 !px-2 !py-0.5 text-[10px] ${
                          relatorio[cenario.id].correto
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {relatorio[cenario.id].correto ? 'Acertou' : 'Revisar'}
                      </span>
                    </li>
                  ) : null,
                )}
              </ol>
            )}

            <div className="mt-3 grid grid-cols-2 gap-2">
              <StatBox label="Casos" value={`${resolvidos}/${TOTAL}`} />
              <StatBox label="De primeira" value={`${primeiraCorreta}/${resolvidos}`} tone="good" />
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
