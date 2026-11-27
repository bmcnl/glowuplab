import { useNavigate } from 'react-router-dom'
import { PlanningPage } from '../features/planning/PlanningPage'
import { ProgramsExtras } from '../features/programs/ProgramsExtras'
import { ProgramsPage } from '../features/programs/ProgramsPage'
import { MeasurementsPage } from '../features/progress/MeasurementsPage'
import { WeightNote } from '../features/progress/WeightNote'
import { Insights } from '../features/progress/Insights'
import { ProgressExtras } from '../features/progress/ProgressExtras'
import { ProgressPage } from '../features/progress/ProgressPage'

export function PlanningRoute() {
  const navigate = useNavigate()
  return <PlanningPage onStartActiveMode={() => navigate('/seance')} />
}

export function ProgramsRoute() {
  const navigate = useNavigate()
  return <ProgramsPage onStartWorkoutSession={() => navigate('/seance')} onNavigateToPlanning={() => navigate('/planning')} extras={<ProgramsExtras />} />
}

export function ProgressRoute() {
  return <ProgressPage extras={<><Insights /><ProgressExtras /></>} />
}

export function MeasurementsRoute() {
  const navigate = useNavigate()
  return <><WeightNote /><MeasurementsPage onBackToProgress={() => navigate('/suivi')} /></>
}
