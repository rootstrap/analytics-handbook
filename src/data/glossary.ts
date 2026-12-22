/**
 * The terms that stay in English in the Spanish version. They are the names of things that
 * exist in Rootshift: translating them would break the match with the repository, the skill
 * and what the team says out loud. In Spanish, the first time one appears in the prose of a
 * page it carries this short gloss in parentheses; one decision, here, not one per page.
 *
 * `match` is the term as it is written, with its plural where it has one; `many` is the gloss
 * for the plural when it differs.
 */
export interface Term {
  term: string
  match: string
  gloss: string
  many?: string
}

export const GLOSSARY: Term[] = [
  { term: 'Ground Truth', match: 'Ground Truth', gloss: 'la fuente de verdad del proyecto' },
  { term: 'capability', match: 'capabilit(?:y|ies)', gloss: 'una funcionalidad especificada del producto', many: 'funcionalidades especificadas del producto' },
  { term: 'contract', match: 'contracts?', gloss: 'el plan de medición', many: 'planes de medición' },
  { term: 'plug', match: 'plugs?', gloss: 'el archivo de la herramienta para planificar y construir', many: 'los archivos de cada herramienta para planificar y construir' },
  { term: 'adapter', match: 'adapters?', gloss: 'el archivo de la herramienta para verificar', many: 'los archivos de cada herramienta para verificar' },
  { term: 'gate', match: 'gates?', gloss: 'un control que frena el trabajo', many: 'controles que frenan el trabajo' },
  { term: 'intake loop', match: 'intake loop', gloss: 'el ciclo de relevamiento inicial' },
  { term: 'evolution loop', match: 'evolution loop', gloss: 'el ciclo que procesa los cambios' },
  { term: 'draft', match: 'draft', gloss: 'borrador' },
  { term: 'in-review', match: 'in-review', gloss: 'en revisión' },
  { term: 'approved', match: 'approved', gloss: 'aprobado' },
  { term: 'needs-revalidation', match: 'needs-revalidation', gloss: 'necesita revalidarse' },
  { term: 'North Star', match: 'North Star', gloss: 'el número que el producto existe para mover' },
  { term: 'chart shape', match: 'chart shapes?', gloss: 'la forma abstracta de un gráfico', many: 'formas abstractas de gráfico' },
  { term: 'never-track list', match: 'never-track list', gloss: 'lo que nunca se trackea' },
  { term: 'Operator', match: 'Operator', gloss: 'quien decide sobre el producto' },
  { term: 'Rootshift', match: 'Rootshift', gloss: 'el agente' },
]
