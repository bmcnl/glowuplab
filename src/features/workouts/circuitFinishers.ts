import { ABS_CIRCUITS, CARDIO_SESSIONS } from '../../data/circuits'
import { getState } from '../../lib/cloud'
import type { SavedCircuit } from '../cardio/MyCircuits'
import { circuitSteps, parseCircuit, type ParsedCircuit } from '../cardio/parseCircuit'

export interface CircuitFinisher { id: string; name: string; summary: string; mine?: boolean; circuit: ParsedCircuit }

/** Tous les circuits Abdos ou Cardio utilisables en finisher : les miens d'abord, puis ceux de l'appli. */
export function circuitFinishers(cat: 'abs' | 'cardio'): CircuitFinisher[] {
  const mine = ((getState().myCircuits as SavedCircuit[] | undefined) ?? [])
    .filter((c) => !c.cat || c.cat === (cat === 'abs' ? 'Abdos' : 'Cardio')) // sans catégorie (anciens circuits) : dans les deux
    .map((c) => ({ id: c.id, name: c.name, summary: `${c.moves.length} mouvements · ${c.rounds} tours`, mine: true, circuit: c }))
  // Les circuits de l'appli passent par le même analyseur que les légendes Instagram (« 10 Crunchs », « 3 min niveau 5 »).
  const app = cat === 'abs'
    ? ABS_CIRCUITS.map((c) => ({ id: c.id, name: c.name.replace(/^\d+\.\s*/, ''), summary: c.focus, circuit: parseCircuit([`${c.rounds ?? 3} tours`, ...c.exercises.map((e) => (/\d/.test(e.reps) ? `${e.reps} ${e.name}` : `30s ${e.name} (${e.reps})`))].join('\n')) }))
    : CARDIO_SESSIONS.map((c) => ({ id: c.id, name: c.name.replace(/^\d+\.\s*/, ''), summary: c.description, circuit: parseCircuit([`${c.rounds ?? 1} tours`, ...(c.intervals ?? []).map((i) => `${i.time} ${i.instruction}`)].join('\n')) }))
  return [...mine, ...app.filter((c) => c.circuit.moves.length)]
}

export const finisherSteps = (f: CircuitFinisher) => circuitSteps(f.circuit)
