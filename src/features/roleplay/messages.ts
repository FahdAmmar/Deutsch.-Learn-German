import type { AnswerVerdict } from '@/lib/answerCompare'

/** What to tell a learner about how a typed answer went. */
export const VERDICT_AR: Record<AnswerVerdict, string> = {
  good: 'ممتاز! إجابتك مطابقة للمطلوب.',
  almost: 'قريب جداً. راجع الكلمات الموسومة ثم انظر إلى الجملة الصحيحة.',
  again: 'حاول مرة أخرى بتمهّل، وقارن إجابتك بالجملة الصحيحة أدناه.',
}
