// @ts-nocheck — composant porté automatiquement depuis l'app d'origine.
import { useState } from 'react'
import confetti from 'canvas-confetti'
import { FINISHERS } from '../../data/circuits'
import { OBJECTIVES, PROGRAM_EQUIPMENT } from '../../data/programs'
import { WEEK_DAYS_SHORT } from '../../lib/constants'
import { useWorkout } from '../../store/WorkoutStore'
import { LEVELS, levelLabel } from './programEngine'
import {
  Award,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  CircleCheck,
  Copy,
  Dumbbell,
  Flame,
  FolderPlus,
  Layers,
  Play,
  Plus,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  TrendingUp,
  Trophy,
  Upload,
  X,
} from 'lucide-react'
export const ProgramsPage = ({ onStartWorkoutSession, onNavigateToPlanning, extras = null as import('react').ReactNode }) => {
  let {
      programs,
      activeProgram,
      routines,
      measurements,
      workouts,
      createCustomProgram,
      deleteCustomProgram,
      startProgram,
      stopActiveProgram,
      exportProgramCode,
      importProgramFromCode,
      startWorkout,
    } = useWorkout(),
    [m, h] = useState(`all`),
    [lvl, setLvl] = useState(`all`),
    [g, v] = useState(`all`),
    [y, b] = useState(null),
    [x, S] = useState({}),
    [C, w] = useState(null),
    [T, E] = useState([1, 3, 5]),
    [D, ee] = useState(new Date().toISOString().split(`T`)[0]),
    [O, te] = useState(false),
    [k, ne] = useState(``),
    [re, ie] = useState(``),
    [ae, oe] = useState(`hypertrophy`),
    [se, A] = useState(6),
    [ce, le] = useState(3),
    [ue, de] = useState(`Intermédiaire`),
    [fe, pe] = useState([`Haltères`, `Machines`]),
    [me, he] = useState(``),
    [ge, _e] = useState(1),
    [ve, ye] = useState(() => ke(6, 3, routines[0]?.id || `booty`)),
    [j, be] = useState(null),
    [xe, Se] = useState(false),
    [Ce, we] = useState(``),
    [Te, Ee] = useState(null),
    [De, Oe] = useState(false)
  function ke(e, t, n) {
    return Array.from(
      {
        length: e,
      },
      (e, r) => {
        let i = r + 1,
          a = Array.from(
            {
              length: 7,
            },
            (e, r) => {
              let a = r + 1,
                o = r < t
              return {
                id: `custom_w${i}_d${a}`,
                dayNumber: a,
                label: o ? `Jour ${a} — Séance ${a}` : `Jour ${a} — Repos`,
                isRest: !o,
                activityType: o ? `Musculation` : `Repos`,
                routineId: o ? n : void 0,
                workoutTitle: o ? `Séance Jour ${a}` : `Repos`,
                durationMinutes: o ? 45 : void 0,
                finisherPresetId: o ? `finisher-tabata-core-30-15` : void 0,
              }
            },
          )
        return {
          weekNumber: i,
          title: `Semaine ${i} — Progression`,
          focusNote:
            i === 1
              ? `Trouvez vos charges de référence avec une technique parfaite.`
              : `Ajoutez +2 kg ou +1 à 2 répétitions par rapport à la semaine précédente.`,
          days: a,
        }
      },
    )
  }
  let Ae = (e) => {
      ;(Ee(e), setTimeout(() => Ee(null), 3500))
    },
    je = programs.filter((e) => !((m !== `all` && e.objective !== m) || (g !== `all` && !e.equipment.includes(g)) || (lvl !== `all` && levelLabel(e.level) !== lvl && levelLabel(e.level) !== `Pour toutes`))),
    Me = (e) => {
      ;(w(e), e.sessionsPerWeek === 4 ? E([1, 2, 4, 5]) : e.sessionsPerWeek >= 5 ? E([1, 2, 3, 5, 6]) : E([1, 3, 5]))
    },
    Ne = async () => {
      C &&
        (T.length === 0
          ? Ae(`Sélectionnez au moins un jour d’entraînement dans la semaine.`)
          : (await startProgram(C.id, T, D),
            w(null),
            b(null),
            confetti({
              particleCount: 65,
              spread: 60,
              origin: {
                y: 0.6,
              },
              colors: [`#C2266F`, `#781539`, `#FBCFE8`],
            }),
            Ae(`Programme "${C.title}" activé ! Vos séances ont été planifiées dans le Calendrier.`)))
    },
    Pe = (t, n, r) => {
      let a = routines.find((e) => e.id === n.routineId) || routines[0],
        o = n.finisherPresetId ? FINISHERS.find((e) => e.id === n.finisherPresetId) : void 0,
        s = (n.exercises || a?.exercises || []).map((e, t) => ({
          ...e,
          id: `prog_ex_${Date.now()}_${t}`,
          sets: e.sets.map((e, n) => ({
            ...e,
            id: `prog_set_${Date.now()}_${t}_${n}`,
            completed: false,
          })),
        }))
      ;(startWorkout({
        name: `${n.workoutTitle || n.label} (${t.title} · Sem. ${r})`,
        exercises: s,
        finisher: o ? `${o.name} — ${o.summary}` : a?.finisher,
        finisherPresetId: n.finisherPresetId,
        programId: t.id,
        programWeekNumber: r,
        programDayId: n.id,
        notes: `Programme ${t.title} — Semaine ${r}/${t.durationWeeks}`,
      }),
        onStartWorkoutSession && onStartWorkoutSession())
    },
    Fe = (e, t) => {
      ;(A(e), le(t), ye(ke(e, t, routines[0]?.id || `booty`)), _e(1))
    },
    Ie = (e, t, n) => {
      ye((r) =>
        r.map((r) => {
          if (r.weekNumber !== e) return r
          let i = [...r.days]
          return (
            (i[t] = {
              ...i[t],
              ...n,
            }),
            {
              ...r,
              days: i,
            }
          )
        }),
      )
    },
    Le = (e) => {
      let t = ve.find((t) => t.weekNumber === e)
      t &&
        (ye((n) =>
          n.map((n) =>
            n.weekNumber === e
              ? n
              : {
                  ...n,
                  days: t.days.map((e, t) => ({
                    ...e,
                    id: `custom_w${n.weekNumber}_d${t + 1}`,
                  })),
                },
          ),
        ),
        Ae(`La structure de la Semaine ${e} a été dupliquée sur toutes les semaines !`))
    },
    Re = async () => {
      if (!k.trim()) {
        Ae(`Donnez un nom à votre programme personnalisé.`)
        return
      }
      let e = OBJECTIVES[ae],
        t = await createCustomProgram({
          title: k.trim(),
          subtitle: re.trim() || `${se} semaines · ${ce} séances/semaine`,
          objective: ae,
          objectiveLabel: e.label,
          durationWeeks: se,
          sessionsPerWeek: ce,
          level: ue,
          coverImage: `https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80`,
          equipment: fe.length > 0 ? fe : [`Haltères`],
          description: me.trim() || `Programme sur-mesure conçu sur GlowUpLab (${se} semaines, objectif ${e.shortLabel}).`,
          coachTips: [`Suivez les recommandations de surcharge progressive (+2 kg ou +1 à 2 reps chaque semaine).`],
          weeks: ve,
        })
      ;(te(false), ne(``), ie(``), Ae(`Programme "${t.title}" créé avec succès !`))
    },
    ze = async () => {
      if (!Ce.trim()) return
      let e = await importProgramFromCode(Ce)
      e ? (Se(false), we(``), Ae(`Programme "${e.title}" importé avec succès !`)) : Ae(`Code ou JSON de programme invalide.`)
    },
    Be = measurements[0],
    Ve = activeProgram?.initialMeasurements || measurements[measurements.length - 1]
  return (
    <div className="space-y-6 pb-28 animate-in fade-in duration-200">
      {Te && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto z-[90] max-w-md bg-[#1F0C17] text-white px-4 py-3 rounded-2xl shadow-2xl border border-pink-500/40 flex items-center gap-2.5 text-xs font-bold animate-in slide-in-from-top-3">
          <CircleCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{Te}</span>
        </div>
      )}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1">
          <div className="space-y-1 max-w-xl">
            <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#1F0C17]">Programmes</h1>
            <p className="text-sm text-[#7A616F] leading-relaxed">
              Un plan sur plusieurs semaines, qui augmente les charges pour toi et se range dans ton planning.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => te(true)}
              className="px-4 py-2.5 rounded-full bg-[#781539] hover:bg-[#3B0726] text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Créer mon programme</span>
            </button>
          </div>
        </div>
      </div>
      {extras}
      {activeProgram && (
        <div className="rounded-[28px] bg-white border-2 border-[#C2266F]/40 p-5 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-[#FCE7F3] text-[#781539] text-[11px] font-extrabold uppercase tracking-wider">
                  Programme actif
                </span>
                <span className="text-xs font-bold text-[#7A616F]">{activeProgram.objectiveLabel}</span>
              </div>
              <h2 className="text-lg font-extrabold text-[#1F0C17] font-display">{activeProgram.programTitle}</h2>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => Oe(true)}
                className="px-3.5 py-2 rounded-xl bg-[#FCE7F3] hover:bg-pink-200 text-[#781539] text-xs font-extrabold flex items-center gap-1.5 transition-colors"
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Écran de Bilan</span>
              </button>
              {onNavigateToPlanning && (
                <button
                  type="button"
                  onClick={onNavigateToPlanning}
                  className="px-3.5 py-2 rounded-xl bg-[#1F0C17] text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-pink-400" />
                  <span>Voir le planning</span>
                </button>
              )}
              <button
                type="button"
                onClick={stopActiveProgram}
                className="px-3 py-2 rounded-xl bg-neutral-100 hover:bg-rose-50 text-neutral-600 hover:text-rose-700 text-xs font-semibold transition-colors"
              >
                Arrêter
              </button>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="text-[#781539]">
                Semaine {activeProgram.currentWeek}/{activeProgram.durationWeeks} — {activeProgram.progressPercent}% complété
              </span>
              <span className="text-[#7A616F]">
                {activeProgram.completedSessionCount}/{activeProgram.totalSessionsPlanned} séances validées ·{' '}
                {activeProgram.totalVolumeKg.toLocaleString(`fr-FR`)} kg soulevés
              </span>
            </div>
            <div className="w-full h-3 bg-[#F4E9F0] rounded-full overflow-hidden border border-[#FBCFE8]">
              <div
                className="h-full bg-gradient-to-r from-[#781539] to-[#C2266F] transition-all duration-500"
                style={{
                  width: `${Math.max(4, activeProgram.progressPercent)}%`,
                }}
              />
            </div>
          </div>
        </div>
      )}
      {/* Classement par niveau (README) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none" role="group" aria-label="Filtrer par niveau">
        {[`all`, ...LEVELS].map((l) => (
          <button key={l} type="button" onClick={() => setLvl(l)} aria-pressed={lvl === l}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${lvl === l ? `bg-[#781539] text-white` : `bg-[#F4E9F0] text-[#7A616F] hover:text-[#1F0C17]`}`}>
            {l === `all` ? `Tous les niveaux` : l}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => h(`all`)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all border ${m === `all` ? `bg-[#781539] text-white border-[#781539] shadow-sm` : `bg-white text-[#593E4C] border-[#FBCFE8] hover:bg-[#FCE7F3]/50`}`}
          >
            Tous les objectifs ({programs.length})
          </button>
          {Object.keys(OBJECTIVES).map((e) => {
            let t = OBJECTIVES[e]
            return (
              <button
                key={e}
                type="button"
                onClick={() => h(e)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all border ${m === e ? `bg-[#781539] text-white border-[#781539] shadow-sm` : `bg-white text-[#593E4C] border-[#FBCFE8] hover:bg-[#FCE7F3]/50`}`}
              >
                {t.label}
              </button>
            )
          })}
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-[11px] font-bold text-[#7A616F] flex items-center gap-1 pr-1 shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#781539]" /> Matériel :
          </span>
          <button
            type="button"
            onClick={() => v(`all`)}
            className={`px-3 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap border transition-all ${g === `all` ? `bg-[#FCE7F3] text-[#781539] border-[#C2266F]` : `bg-white text-[#7A616F] border-[#E6D5DF]`}`}
          >
            Tout voir
          </button>
          {PROGRAM_EQUIPMENT.map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => v(g === e ? `all` : e)}
              className={`px-3 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap border transition-all ${g === e ? `bg-[#FCE7F3] text-[#781539] border-[#C2266F]` : `bg-white text-[#7A616F] border-[#E6D5DF] hover:border-[#C2266F]/50`}`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {je.map((e) => {
          let t = OBJECTIVES[e.objective] || OBJECTIVES.hypertrophy,
            n = activeProgram?.programId === e.id && !activeProgram.isCompleted,
            i = x[e.id] ?? 0
          return (
            <div
              key={e.id}
              className={`rounded-[30px] bg-white border transition-all overflow-hidden shadow-sm hover:shadow-md flex flex-col ${n ? `border-2 border-[#C2266F]` : `border-[#FBCFE8]`}`}
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#1F0C17]">
                <div className="w-full h-full" style={programCover(e)} aria-hidden="true" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E0513] via-[#1E0513]/40 to-transparent" />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#781539] text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                    {t.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {n && <span className="px-2.5 py-1 rounded-full bg-[#C2266F] text-white text-[11px] font-extrabold">EN COURS</span>}
                    <button
                      type="button"
                      onClick={() => be(e)}
                      className="p-2 rounded-full bg-black/45 hover:bg-black/70 text-white backdrop-blur-xs transition-colors"
                      title="Partager ou exporter ce programme"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                    {e.isCustom && (
                      <button
                        type="button"
                        onClick={() => deleteCustomProgram(e.id)}
                        className="p-2 rounded-full bg-black/45 hover:bg-rose-600 text-white backdrop-blur-xs transition-colors"
                        title="Supprimer ce programme personnalisé"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <h3 className="text-lg sm:text-xl font-extrabold font-display leading-tight">{e.title}</h3>
                  <p className="text-xs text-pink-100/90 line-clamp-1 mt-0.5">{e.subtitle}</p>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3.5">
                  <ProgramSpecs program={e} />
                  <p className="text-xs text-[#593E4C] leading-relaxed">{e.description}</p>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#7A616F] block">Matériel requis :</span>
                    <div className="flex flex-wrap gap-1.5">
                      {e.equipment.map((e) => (
                        <button
                          key={e}
                          type="button"
                          onClick={() => v(g === e ? `all` : e)}
                          className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all ${g === e ? `bg-[#781539] text-white border-[#781539]` : `bg-[#F4E9F0] text-[#781539] border-[#FBCFE8] hover:bg-[#FCE7F3]`}`}
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#FBCFE8] bg-[#FCFBF9] overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        S((t) => ({
                          ...t,
                          [e.id]: i === 1 ? 0 : 1,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-extrabold text-[#3B0726] hover:bg-[#FCE7F3]/40 transition-colors"
                    >
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-[#C2266F]" />
                        <span>Voir les {e.weeks.length} semaines</span>
                      </span>
                      {i === 1 ? <ChevronUp className="w-4 h-4 text-[#781539]" /> : <ChevronDown className="w-4 h-4 text-[#781539]" />}
                    </button>
                    {i === 1 && e.weeks[0] && (
                      <div className="p-3 border-t border-[#FBCFE8] space-y-2 bg-white">
                        <p className="text-[11px] font-bold text-[#781539]">{e.weeks[0].title}</p>
                        <div className="space-y-1.5">
                          {e.weeks[0].days.map((t) => (
                            <div
                              key={t.id}
                              className={`px-2.5 py-1.5 rounded-xl text-[11px] flex items-center justify-between gap-2 ${t.isRest ? `bg-neutral-50 text-neutral-400` : `bg-[#FDF2F8] text-[#3B0726] font-semibold`}`}
                            >
                              <span className="truncate">{t.label}</span>
                              {!t.isRest && (
                                <button
                                  type="button"
                                  onClick={() => Pe(e, t, 1)}
                                  className="min-h-8 px-3 rounded-full bg-[#781539] text-white text-xs font-semibold shrink-0 hover:bg-[#3B0726]"
                                >
                                  Lancer
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="pt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => b(e)}
                    className="min-h-12 px-4 rounded-full bg-[#FCE7F3] hover:bg-[#FBCFE8] text-[#781539] font-semibold text-sm whitespace-nowrap transition-colors"
                  >
                    Détails
                  </button>
                  <button
                    type="button"
                    onClick={() => Me(e)}
                    className="min-h-12 px-4 rounded-full bg-[#781539] hover:bg-[#3B0726] text-white font-semibold text-sm whitespace-nowrap flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>{n ? `Modifier les jours` : `Démarrer`}</span>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      {y && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1F0C17]/70 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-[32px] border border-[#FBCFE8] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-150">
            <div className="relative h-44 bg-[#1F0C17] shrink-0">
              <div className="w-full h-full" style={programCover(y)} aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E0513] via-[#1E0513]/40 to-transparent" />
              <button
                type="button"
                onClick={() => b(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="px-2.5 py-0.5 rounded-full bg-[#C2266F] text-[11px] font-extrabold uppercase">{y.objectiveLabel}</span>
                <h2 className="text-xl sm:text-2xl font-extrabold font-display mt-1">{y.title}</h2>
                <p className="text-xs text-pink-100">{y.subtitle}</p>
              </div>
            </div>
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {y.coachTips && y.coachTips.length > 0 && (
                <div className="p-4 rounded-2xl bg-[#FDF2F8] border border-[#FBCFE8] space-y-1.5">
                  <span className="text-xs font-extrabold text-[#781539] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#C2266F]" /> Conseils de la coach
                  </span>
                  {y.coachTips.map((e, t) => (
                    <p key={t} className="text-xs text-[#593E4C]">
                      • {e}
                    </p>
                  ))}
                </div>
              )}
              <div className="space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#781539]">
                  Structure complète ({y.weeks.length} semaines)
                </h3>
                {y.weeks.map((e) => {
                  let t = (x[`detail_${y.id}`] ?? 1) === e.weekNumber
                  return (
                    <div key={e.weekNumber} className="rounded-2xl border border-[#FBCFE8] overflow-hidden bg-[#FCFBF9]">
                      <button
                        type="button"
                        onClick={() =>
                          S((n) => ({
                            ...n,
                            [`detail_${y.id}`]: t ? 0 : e.weekNumber,
                          }))
                        }
                        className="w-full px-4 py-3 text-left flex items-center justify-between bg-white hover:bg-[#FDF2F8] transition-colors"
                      >
                        <div>
                          <span className="text-xs font-extrabold text-[#1F0C17] block">{e.title}</span>
                          {e.focusNote && <span className="text-[11px] text-[#7A616F]">{e.focusNote}</span>}
                        </div>
                        {t ? <ChevronUp className="w-4 h-4 text-[#781539]" /> : <ChevronDown className="w-4 h-4 text-[#781539]" />}
                      </button>
                      {t && (
                        <div className="p-3.5 border-t border-[#FBCFE8] space-y-2 bg-[#FCFBF9]">
                          {e.days.map((t) => {
                            let n = t.finisherPresetId ? FINISHERS.find((e) => e.id === t.finisherPresetId) : void 0
                            return (
                              <div
                                key={t.id}
                                className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${t.isRest ? `bg-neutral-50 border-neutral-200/70 text-neutral-400` : `bg-white border-[#FBCFE8] text-[#1F0C17]`}`}
                              >
                                <div className="min-w-0">
                                  <p className="text-xs font-bold truncate">{t.label}</p>
                                  {!t.isRest && (
                                    <p className="text-[11px] text-[#7A616F] mt-0.5">
                                      {t.workoutTitle}
                                      {n ? ` · Finisher : ${n.name}` : ``}
                                    </p>
                                  )}
                                </div>
                                {!t.isRest && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      ;(b(null), Pe(y, t, e.weekNumber))
                                    }}
                                    className="px-3 py-1.5 rounded-xl bg-[#781539] hover:bg-[#C2266F] text-white text-xs font-bold shrink-0 flex items-center gap-1"
                                  >
                                    <Play className="w-3 h-3 fill-white" />
                                    <span>Démarrer</span>
                                  </button>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="p-4 border-t border-[#FBCFE8] bg-[#FDF2F8] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => b(null)}
                className="px-4 py-2.5 rounded-xl bg-white text-[#593E4C] text-xs font-bold border border-[#FBCFE8]"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() => {
                  let e = y
                  ;(b(null), Me(e))
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#781539] to-[#C2266F] text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Planifier dans mon calendrier</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {C && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-[#1F0C17]/70 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-[32px] border border-[#FBCFE8] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C2266F] block">Planification automatique</span>
                <h3 className="text-lg font-extrabold text-[#1F0C17] font-display">Démarrer « {C.title} »</h3>
                <p className="text-xs text-[#7A616F] mt-0.5">
                  Fréquence recommandée : <strong>{C.sessionsPerWeek} séances / semaine</strong> pendant {C.durationWeeks} semaines.
                </p>
              </div>
              <button type="button" onClick={() => w(null)} className="p-1.5 rounded-full bg-[#FDF2F8] text-[#781539]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-extrabold text-[#1F0C17] block">
                1. Sélectionnez vos jours d’entraînement préférés ({T.length} choisis)
              </label>
              <div className="grid grid-cols-7 gap-1.5">
                {WEEK_DAYS_SHORT.map((e) => {
                  let t = T.includes(e.dayOfWeek)
                  return (
                    <button
                      key={e.dayOfWeek}
                      type="button"
                      onClick={() => E((t) => (t.includes(e.dayOfWeek) ? t.filter((t) => t !== e.dayOfWeek) : [...t, e.dayOfWeek]))}
                      className={`py-3 rounded-2xl text-xs font-extrabold border transition-all ${t ? `bg-[#781539] text-white border-[#781539] shadow-sm` : `bg-[#FDF2F8] text-[#7A616F] border-[#FBCFE8]`}`}
                    >
                      {e.short}
                    </button>
                  )
                })}
              </div>
              <p className="text-[11px] text-[#7A616F]">
                Les jours non sélectionnés seront automatiquement configurés en jours de repos recommandés dans votre Planning.
              </p>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-[#1F0C17] block">2. Date de début du programme</label>
              <input
                type="date"
                value={D}
                onChange={(e) => ee(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border border-[#FBCFE8] bg-[#FDF2F8] text-xs font-bold text-[#1F0C17]"
              />
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 space-y-1">
              <p className="font-extrabold flex items-center gap-1.5">
                <CircleCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                Synchronisation Calendrier & Accueil
              </p>
              <p>
                Vos séances et Finishers seront automatiquement injectés dans votre Planning Hebdomadaire et dans le widget « 3 prochains
                jours » de l’accueil.
              </p>
            </div>
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => w(null)}
                className="px-4 py-3 rounded-2xl bg-neutral-100 text-neutral-700 text-xs font-bold"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={Ne}
                className="flex-1 py-3 px-5 rounded-2xl bg-gradient-to-r from-[#781539] to-[#C2266F] text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-sm"
              >
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>Activer et planifier mes séances</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {O && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-[#1F0C17]/70 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-[32px] border border-[#FBCFE8] p-6 shadow-2xl max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-[#FBCFE8]">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C2266F] block">Programme sur mesure</span>
                <h3 className="text-lg font-extrabold text-[#1F0C17] font-display">Créer mon programme</h3>
              </div>
              <button type="button" onClick={() => te(false)} className="p-2 rounded-full bg-[#FDF2F8] text-[#781539]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-[#1F0C17]">Nom du programme *</label>
                  <input
                    type="text"
                    value={k}
                    onChange={(e) => ne(e.target.value)}
                    placeholder="ex: Mon Cycle Booty & Core"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] font-bold text-[#1F0C17]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-[#1F0C17]">Objectif principal</label>
                  <select
                    value={ae}
                    onChange={(e) => oe(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] font-bold text-[#1F0C17]"
                  >
                    {Object.keys(OBJECTIVES).map((e) => (
                      <option key={e} value={e}>
                        {OBJECTIVES[e].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-[#1F0C17]">Durée (Semaines)</label>
                  <select
                    value={se}
                    onChange={(e) => Fe(Number(e.target.value), ce)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] font-bold text-[#1F0C17]"
                  >
                    {[4, 6, 8, 12].map((e) => (
                      <option key={e} value={e}>
                        {e} semaines
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-[#1F0C17]">Séances / semaine</label>
                  <select
                    value={ce}
                    onChange={(e) => Fe(se, Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] font-bold text-[#1F0C17]"
                  >
                    {[2, 3, 4, 5, 6].map((e) => (
                      <option key={e} value={e}>
                        {e} séances / sem
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-[#1F0C17]">Niveau</label>
                  <select
                    value={ue}
                    onChange={(e) => de(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] font-bold text-[#1F0C17]"
                  >
                    <option value="Débutant">Débutant</option>
                    <option value="Intermédiaire">Intermédiaire</option>
                    <option value="Avancé">Avancé</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="font-bold text-[#1F0C17] block">Matériel requis</label>
                <div className="flex flex-wrap gap-1.5">
                  {PROGRAM_EQUIPMENT.map((e) => {
                    let t = fe.includes(e)
                    return (
                      <button
                        key={e}
                        type="button"
                        onClick={() => pe((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]))}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all ${t ? `bg-[#781539] text-white border-[#781539]` : `bg-white text-[#7A616F] border-[#FBCFE8]`}`}
                      >
                        {e}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-[#FCFBF9] border border-[#FBCFE8] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-extrabold text-[#1F0C17] uppercase tracking-wider">
                    Constructeur de Semaines (Semaine {ge}/{se})
                  </span>
                  <button
                    type="button"
                    onClick={() => Le(ge)}
                    className="px-3 py-1.5 rounded-xl bg-[#FCE7F3] hover:bg-pink-200 text-[#781539] font-extrabold text-[11px] flex items-center gap-1.5 transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Dupliquer la Semaine {ge} sur tout le programme</span>
                  </button>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {ve.map((e) => (
                    <button
                      key={e.weekNumber}
                      type="button"
                      onClick={() => _e(e.weekNumber)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold whitespace-nowrap ${ge === e.weekNumber ? `bg-[#781539] text-white` : `bg-white text-[#7A616F] border border-[#FBCFE8]`}`}
                    >
                      Sem. {e.weekNumber}
                    </button>
                  ))}
                </div>
                {(() => {
                  let e = ve.find((e) => e.weekNumber === ge)
                  return e ? (
                    <div className="space-y-2">
                      {e.days.map((e, t) => (
                        <div
                          key={e.id}
                          className="p-3 rounded-xl bg-white border border-[#FBCFE8] grid grid-cols-1 sm:grid-cols-12 gap-2 items-center"
                        >
                          <div className="sm:col-span-3 flex items-center justify-between sm:justify-start gap-2">
                            <span className="font-extrabold text-[#781539]">Jour {e.dayNumber}</span>
                            <button
                              type="button"
                              onClick={() =>
                                Ie(ge, t, {
                                  isRest: !e.isRest,
                                  label: e.isRest ? `Jour ${e.dayNumber} — Séance` : `Jour ${e.dayNumber} — Repos`,
                                })
                              }
                              className={`px-2 py-0.5 rounded-lg text-[11px] font-bold ${e.isRest ? `bg-neutral-200 text-neutral-700` : `bg-emerald-100 text-emerald-800`}`}
                            >
                              {e.isRest ? `Repos` : `Entraînement`}
                            </button>
                          </div>
                          {e.isRest ? (
                            <div className="sm:col-span-9 text-[11px] text-neutral-400 italic">
                              Journée de récupération musculaire ou mobilité douce
                            </div>
                          ) : (
                            <>
                              <div className="sm:col-span-5">
                                <select
                                  value={e.routineId || ``}
                                  onChange={(n) => {
                                    let r = routines.find((e) => e.id === n.target.value)
                                    Ie(ge, t, {
                                      routineId: n.target.value,
                                      workoutTitle: r ? r.name : e.workoutTitle,
                                      label: `Jour ${e.dayNumber} — ${r ? r.name : `Séance`}`,
                                    })
                                  }}
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#FBCFE8] bg-[#FDF2F8] text-[11px] font-bold text-[#1F0C17]"
                                >
                                  {routines.map((e) => (
                                    <option key={e.id} value={e.id}>
                                      {e.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div className="sm:col-span-4">
                                <select
                                  value={e.finisherPresetId || ``}
                                  onChange={(e) =>
                                    Ie(ge, t, {
                                      finisherPresetId: e.target.value || void 0,
                                    })
                                  }
                                  className="w-full px-2.5 py-1.5 rounded-lg border border-[#FBCFE8] bg-white text-[11px] font-semibold text-[#593E4C]"
                                >
                                  <option value="">Sans finisher</option>
                                  {FINISHERS.map((e) => (
                                    <option key={e.id} value={e.id}>
                                      🔥 {e.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : null
                })()}
              </div>
            </div>
            <div className="pt-3 border-t border-[#FBCFE8] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => te(false)}
                className="px-4 py-2.5 rounded-xl bg-neutral-100 text-neutral-700 text-xs font-bold"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={Re}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#781539] to-[#C2266F] text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md"
              >
                <FolderPlus className="w-4 h-4" />
                <span>Enregistrer mon programme</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {j && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-[#1F0C17]/70 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-[32px] border border-[#FBCFE8] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#1F0C17] font-display">Partager « {j.title} »</h3>
              <button type="button" onClick={() => be(null)} className="p-1.5 rounded-full bg-[#FDF2F8] text-[#781539]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#7A616F]">
              Partagez ce code unique ou le fichier JSON avec une amie ou votre coach pour qu’elle puisse importer l’intégralité des{' '}
              {j.durationWeeks} semaines.
            </p>
            <div className="p-3 rounded-2xl bg-[#FDF2F8] border border-[#FBCFE8]">
              <p className="text-[11px] font-mono text-[#781539] break-all line-clamp-3">{exportProgramCode(j)}</p>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={async () => {
                  let e = exportProgramCode(j)
                  ;(navigator.clipboard && (await navigator.clipboard.writeText(e)), Ae(`Code de partage copié dans le presse-papiers !`))
                }}
                className="py-3 px-3 rounded-2xl bg-[#781539] text-white text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copier le code</span>
              </button>
              <button
                type="button"
                onClick={async () => {
                  let e = JSON.stringify(j, null, 2)
                  ;(navigator.clipboard && (await navigator.clipboard.writeText(e)), Ae(`Structure JSON copiée dans le presse-papiers !`))
                }}
                className="py-3 px-3 rounded-2xl bg-[#FCE7F3] text-[#781539] text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Copier JSON</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {xe && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-[#1F0C17]/70 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-[32px] border border-[#FBCFE8] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#1F0C17] font-display">Importer un Programme (Code ou JSON)</h3>
              <button type="button" onClick={() => Se(false)} className="p-1.5 rounded-full bg-[#FDF2F8] text-[#781539]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={4}
              value={Ce}
              onChange={(e) => we(e.target.value)}
              placeholder="Collez ici le code de partage GlowUpLab ou le JSON du programme..."
              className="w-full p-3.5 rounded-2xl border border-[#FBCFE8] bg-[#FDF2F8] text-xs font-mono text-[#1F0C17]"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => Se(false)}
                className="px-4 py-2.5 rounded-xl bg-neutral-100 text-neutral-700 text-xs font-bold"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={ze}
                className="px-5 py-2.5 rounded-xl bg-[#781539] text-white text-xs font-extrabold flex items-center gap-1.5"
              >
                <Upload className="w-4 h-4" />
                <span>Importer dans mon catalogue</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {De && activeProgram && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#12030D]/85 backdrop-blur-md p-4 overflow-y-auto">
          <div className="w-full max-w-lg bg-gradient-to-b from-[#1F0C17] to-[#160410] border border-pink-500/40 rounded-[32px] p-6 text-white shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-amber-400 flex items-center justify-center text-slate-950 shadow-lg">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-pink-400 block">Bilan Glow Up Lab</span>
                  <h3 className="text-xl font-extrabold font-display">{activeProgram.programTitle}</h3>
                </div>
              </div>
              <button type="button" onClick={() => Oe(false)} className="p-2 rounded-full bg-white/10 text-pink-200">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-pink-500/25">
                <Dumbbell className="w-4 h-4 text-pink-400 mx-auto mb-1" />
                <span className="text-lg font-black block">{activeProgram.totalVolumeKg.toLocaleString(`fr-FR`)} kg</span>
                <span className="text-[11px] text-pink-200/70 uppercase font-bold">Volume total soulevé</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-pink-500/25">
                <CircleCheck className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <span className="text-lg font-black block">
                  {activeProgram.completedSessionCount} / {activeProgram.totalSessionsPlanned}
                </span>
                <span className="text-[11px] text-pink-200/70 uppercase font-bold">Séances validées</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-pink-500/25">
                <Award className="w-4 h-4 text-amber-400 mx-auto mb-1" />
                <span className="text-lg font-black block">{activeProgram.progressPercent}%</span>
                <span className="text-[11px] text-pink-200/70 uppercase font-bold">Progression globale</span>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-pink-300 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4" /> Évolution des Mensurations (Jour 1 → Aujourd’hui)
                </span>
              </div>
              {Ve && Be ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                  {[
                    {
                      label: `Poids`,
                      start: Ve.weight,
                      end: Be.weight,
                      unit: `kg`,
                    },
                    {
                      label: `Taille`,
                      start: Ve.waist,
                      end: Be.waist,
                      unit: `cm`,
                    },
                    {
                      label: `Hanches / Fessiers`,
                      start: Ve.hips,
                      end: Be.hips,
                      unit: `cm`,
                    },
                    {
                      label: `Cuisses`,
                      start: Ve.thighs,
                      end: Be.thighs,
                      unit: `cm`,
                    },
                  ].map((e) => {
                    let t = e.start !== void 0 && e.end !== void 0 ? Number((e.end - e.start).toFixed(1)) : null
                    return (
                      <div key={e.label} className="p-2.5 rounded-xl bg-black/30 border border-white/10">
                        <span className="text-[11px] text-pink-200/70 font-bold block">{e.label}</span>
                        <span className="text-xs font-extrabold text-white block mt-0.5">
                          {e.end === void 0 ? `—` : `${e.end} ${e.unit}`}
                        </span>
                        {t !== null && (
                          <span
                            className={`text-[11px] font-bold block ${t > 0 ? `text-emerald-400` : t < 0 ? `text-pink-400` : `text-white/50`}`}
                          >
                            {t > 0 ? `+${t}` : t} {e.unit}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="text-xs text-pink-200/75">
                  Ajoutez vos mensurations dans l’onglet « Progrès » pour visualiser automatiquement votre comparatif Jour 1 vs Dernier
                  jour.
                </p>
              )}
            </div>
            <div className="p-3.5 rounded-2xl bg-pink-500/15 border border-pink-500/30 flex items-center justify-between text-xs">
              <span className="font-bold text-pink-100 flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" />
                Finishers relevés en fin de séance :
              </span>
              <span className="font-extrabold text-white">
                {workouts.filter((e) => e.finisherLog || e.finisher).length} Finishers validés
              </span>
            </div>
            <button
              type="button"
              onClick={() => Oe(false)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#C2266F] to-[#781539] text-white font-extrabold text-xs"
            >
              Continuer ma progression GlowUpLab
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Couverture de programme : un dégradé propre à chaque programme, dans les tons de l'appli
 * (prune, rose, rose poudré, pêche, lilas, nuit), avec un halo lumineux pour donner du relief.
 */
const COVER_GRADIENTS = {
  booty8: ['#F25C9E', '#B0215F', '#4A0A24'],
  fessabdos8: ['#FFB3D1', '#C2266F', '#781539'],
  vshape6: ['#E7C6F5', '#B07BD9', '#5B2A7E'],
  sablier10: ['#C2367A', '#781539', '#1F0C17'],
  debut4: ['#FDE3EF', '#F6A1CE', '#D4417F'],
  seche6: ['#FFD2B8', '#F4729F', '#B0215F'],
  posture8: ['#D9C2F2', '#9B5FC4', '#3E1A5C'],
  maison6: ['#FFE0CC', '#F59AC6', '#C2367A'],
  reprise3: ['#FCEFF7', '#F9C6DB', '#C9A7F0'],
  force8: ['#8E2150', '#3C1628', '#12030D'],
  express2: ['#FF8FBF', '#C2266F', '#5B1240'],
  run2adv: ['#FFB199', '#C2266F', '#781539'],
  hyb2: ['#FFC9A8', '#E65A8C', '#5B1240'],
  hyb4: ['#C9A7F0', '#A12A5E', '#2C0F1D'],
}
const FALLBACK_GRADIENTS = Object.values(COVER_GRADIENTS)
function programCover(p) {
  let c = COVER_GRADIENTS[p?.id]
  if (!c) { const k = String(p?.id ?? p?.title ?? '').split('').reduce((a, ch) => a + ch.charCodeAt(0), 0); c = FALLBACK_GRADIENTS[k % FALLBACK_GRADIENTS.length] }
  const [a, b, d] = c
  return {
    background: `radial-gradient(60% 70% at 82% 18%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 60%), radial-gradient(120% 120% at 85% 10%, ${a} 0%, ${b} 50%, ${d} 100%)`,
  }
}

/** Jours proposés par défaut selon la fréquence (même règle qu'à l'activation du programme). 1 = lundi … 7 = dimanche. */
const defaultDays = (n: number) => (n >= 5 ? [1, 2, 3, 5, 6] : n === 4 ? [1, 2, 4, 5] : n === 2 ? [2, 5] : n === 1 ? [3] : [1, 3, 5])
const LEVEL_STEP = { Débutante: 1, Intermédiaire: 2, Avancée: 3, 'Pour toutes': 0 }

/** Durée, fréquence et niveau d'un programme, chacun avec un repère visuel qui porte l'information. */
function ProgramSpecs({ program }: { program: { durationWeeks: number; sessionsPerWeek: number; level?: string } }) {
  const weeks = Number(program.durationWeeks) || 0
  const perWeek = Number(program.sessionsPerWeek) || 0
  const level = levelLabel(program.level)
  const step = LEVEL_STEP[level]
  const days = defaultDays(perWeek)
  return (
    <div className="rounded-2xl border border-[#F3E5ED] bg-[#FCF9FC]">
      <dl className="grid grid-cols-[1fr_1fr_1.3fr] divide-x divide-[#F3E5ED]">
        <div className="px-2.5 py-3 sm:px-3">
          <dt className="text-xs text-[#7A616F]">Durée</dt>
          <dd className="mt-0.5">
            <span className="font-display text-2xl font-bold text-[#1F0C17] tabular-nums">{weeks}</span>
            <span className="ml-1 text-xs font-semibold text-[#7A616F]">sem.</span>
            <span className="mt-2 flex gap-[3px]" aria-hidden="true">
              {Array.from({ length: Math.min(weeks, 12) }, (_, i) => <span key={i} className="h-1.5 flex-1 rounded-full bg-[#781539]" style={{ opacity: 0.35 + (0.65 * (i + 1)) / Math.min(weeks, 12) }} />)}
            </span>
          </dd>
        </div>
        <div className="px-2.5 py-3 sm:px-3">
          <dt className="text-xs text-[#7A616F]">Fréquence</dt>
          <dd className="mt-0.5">
            <span className="font-display text-2xl font-bold text-[#1F0C17] tabular-nums">{perWeek}</span>
            <span className="ml-1 text-xs font-semibold text-[#7A616F]">/ sem.</span>
            <span className="mt-2 flex justify-between" aria-hidden="true" title="Du lundi au dimanche">
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <span key={d} className={`size-2 rounded-full ${days.includes(d) ? 'bg-[#781539]' : 'bg-[#EADCE4]'}`} />
              ))}
            </span>
            <span className="sr-only">Par exemple {days.map((d) => ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'][d - 1]).join(', ')}</span>
          </dd>
        </div>
        <div className="px-2.5 py-3 sm:px-3">
          <dt className="text-xs text-[#7A616F]">Niveau</dt>
          <dd className="mt-0.5">
            <span className="block text-[13px] font-bold leading-8 tracking-tight text-[#1F0C17] sm:text-sm">{level}</span>
            <span className="mt-2 flex items-end gap-[3px]" aria-hidden="true">
              {[1, 2, 3].map((n) => (
                <span key={n} className={`w-1.5 rounded-[2px] ${step === 0 ? 'bg-[#781539]/40' : n <= step ? 'bg-[#781539]' : 'bg-[#EADCE4]'}`} style={{ height: 2 + n * 4 }} />
              ))}
            </span>
          </dd>
        </div>
      </dl>
      {weeks > 0 && perWeek > 0 && (
        <p className="border-t border-[#F3E5ED] px-3 py-2 text-xs text-[#7A616F]">
          <span className="font-semibold text-[#1F0C17] tabular-nums">{weeks * perWeek} séances</span> au total · jours au choix
        </p>
      )}
    </div>
  )
}
