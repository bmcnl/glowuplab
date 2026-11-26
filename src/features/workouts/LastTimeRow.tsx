import { useWorkout } from '../../store/WorkoutStore'
import type { WorkoutExercise } from '../../types'
import { lastTime, suggestLoad } from '../programs/programEngine'

const kg = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',')
const fdate = (d: string) => new Date(`${d.slice(0, 10)}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })

/**
 * « Dernière fois » pendant la séance (app d'origine) : séries de la dernière séance,
 * bouton « Reprendre » (mêmes reps et charges) et charge suggérée 💡 selon le ressenti.
 */
export function LastTimeRow({ index }: { index: number }) {
  const { activeWorkout, updateActiveWorkout, workouts, allExercises } = useWorkout()
  const it = activeWorkout?.exercises[index]
  if (!activeWorkout || !it) return null
  const lt = lastTime(it.exerciseId, workouts)
  if (!lt) return null
  const ex = allExercises.find((e) => e.id === it.exerciseId)
  const sg = suggestLoad(ex, lt.sets)
  const apply = (weight?: number) => {
    const t = Date.now()
    const sets = lt.sets.map((s, j) => ({
      id: `s_${t}_${j}`, setNumber: j + 1, completed: false,
      targetReps: Number(s.actualReps ?? s.targetReps) || 10, actualReps: Number(s.actualReps ?? s.targetReps) || 10,
      targetWeight: weight ?? (Number(s.actualWeight ?? s.targetWeight) || 0), actualWeight: weight ?? (Number(s.actualWeight ?? s.targetWeight) || 0),
    }))
    const next: WorkoutExercise[] = activeWorkout.exercises.map((e, k) => (k === index ? { ...e, sets } : e))
    updateActiveWorkout({ ...activeWorkout, exercises: next })
  }
  return (
    <p className="mb-2 flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#B98AA2]">
      <span>Dernière fois ({fdate(lt.date)}) : <span className="font-mono">{lt.sets.map((s) => `${s.actualReps ?? s.targetReps}×${kg(Number(s.actualWeight ?? s.targetWeight) || 0)}`).join(' · ')}</span></span>
      <button type="button" onClick={() => apply()} className="rounded-full bg-white/10 px-2 py-0.5 font-semibold text-[#F9D3E3]">Reprendre</button>
      {sg > 0 && <button type="button" onClick={() => apply(sg)} className="rounded-full bg-[#EA3E8E] px-2 py-0.5 font-semibold text-white">💡 {kg(sg)} kg</button>}
    </p>
  )
}
