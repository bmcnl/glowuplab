import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Icon, type IconName } from '../components/Icon'
import { ActiveWorkoutPage } from '../features/workouts/ActiveWorkoutPage'
import { QuickSession } from '../features/workouts/QuickSession'
import { WorkoutsPage } from '../features/workouts/WorkoutsPage'

const SHORTCUTS: { label: string; hint: string; icon: IconName; to?: string }[] = [
  { label: 'Séance rapide', hint: '20 min, une zone', icon: 'stopwatch' },
  { label: 'Exercices', hint: 'Fiches et guides', icon: 'dumbbell', to: '/exercices' },
  { label: 'Planning', hint: 'Ta semaine', icon: 'calendar', to: '/planning' },
  { label: 'Cardio', hint: 'Séances guidées', icon: 'runner', to: '/cardio' },
]

export function WorkoutsRoute() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [quick, setQuick] = useState(params.get('rapide') === '1')
  const close = () => { setQuick(false); if (params.has('rapide')) setParams({}, { replace: true }) }
  // Bouton « + » de la barre : ouvre directement « Saisir ma séance ».
  const wantsBuilder = params.get('nouvelle') === '1'
  const [builderKey, setBuilderKey] = useState(0)
  useEffect(() => {
    if (!wantsBuilder) return
    setBuilderKey((k) => k + 1)
    setParams({}, { replace: true })
  }, [wantsBuilder, setParams])
  return (
    <>
      <WorkoutsPage key={builderKey} openBuilder={builderKey > 0} onStartActiveMode={() => navigate('/seance')} shortcuts={
        <nav aria-label="Raccourcis" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SHORTCUTS.map((s) => {
            const body = (<>
              <Icon name={s.icon} className="size-5 shrink-0 text-plum" />
              <span className="min-w-0"><span className="block text-sm font-semibold">{s.label}</span><span className="block truncate text-xs text-muted">{s.hint}</span></span>
            </>)
            const cls = 'flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-surface px-3.5 py-2.5 text-left hover:border-blush-line'
            return s.to ? <Link key={s.label} to={s.to} className={cls}>{body}</Link> : <button key={s.label} onClick={() => setQuick(true)} className={cls}>{body}</button>
          })}
        </nav>
      } />
      <QuickSession open={quick} onClose={close} />
    </>
  )
}

export function ActiveWorkoutRoute() {
  const navigate = useNavigate()
  return <ActiveWorkoutPage onFinishWorkout={() => navigate('/')} onExit={() => navigate('/seances')} />
}
