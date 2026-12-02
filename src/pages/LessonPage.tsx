import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Dumbbell,
  Globe,
  Languages,
  ListChecks,
  MessageCircle,
  MousePointerClick,
  Sparkles,
  Volume2,
} from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'

import { Illustration } from '@/components/art'
import { Band, Button, Card, InlineMarkup } from '@/components/ui'
import { ExerciseRunner } from '@/features/exercises/ExerciseRunner'
import { ComparisonLadder } from '@/features/grammar/ComparisonLadder'
import { CanDoList } from '@/features/lessons/CanDoList'
import { CommonMistakesList } from '@/features/lessons/CommonMistakesList'
import { DialogueDisplay } from '@/features/lessons/DialogueDisplay'
import { ExampleSentence } from '@/features/lessons/ExampleSentence'
import { InteractiveDiagram } from '@/features/lessons/InteractiveDiagram'
import { LessonExplanation } from '@/features/lessons/LessonExplanation'
import { LessonHero } from '@/features/lessons/LessonHero'
import { LessonSectionNav } from '@/features/lessons/LessonSectionNav'
import type { LessonSectionLink } from '@/features/lessons/LessonSectionNav'
import { PronunciationTips } from '@/features/lessons/PronunciationTips'
import { ArabicSpeakerNotes } from '@/features/lessons/ArabicSpeakerNotes'
import { SectionHeading } from '@/features/lessons/SectionHeading'
import { getContrastiveNotes } from '@/data/contrastive'
import { GermanWord } from '@/features/speech/GermanWord'
import { GrammarTopicCard } from '@/features/grammar/GrammarTopicCard'
import { RelatedGrammarRules } from '@/features/grammar/links/RelatedGrammarRules'
import { FlipVocabularyCard } from '@/features/vocabulary/FlipVocabularyCard'
import { NextInPlan } from '@/features/levels/NextInPlan'
import { getLesson, getModuleById } from '@/lib/curriculum'
import { getGrammarRulesForLesson } from '@/lib/grammarLinks'
import { useProgressStore } from '@/store/progressStore'
import { useSettingsStore } from '@/store/settingsStore'
import { speechService, GERMAN_LOCALE } from '@/services/speech'
import type { CEFRLevel } from '@/types'

export default function LessonPage() {
  const { level, lessonId } = useParams<{ level: string; lessonId: string }>()
  const normalizedLevel = (level?.toUpperCase() ?? '') as CEFRLevel
  const lesson = lessonId ? getLesson(normalizedLevel, lessonId) : undefined

  const startLesson = useProgressStore((state) => state.startLesson)
  const completeLesson = useProgressStore((state) => state.completeLesson)
  const isCompleted = useProgressStore((state) => (lesson ? state.isLessonCompleted(lesson.id) : false))
  const autoPlayPronunciation = useSettingsStore((state) => state.settings.autoPlayPronunciation)
  const speechRate = useSettingsStore((state) => state.settings.speechRate)

  const [exerciseAccuracy, setExerciseAccuracy] = useState<number | null>(null)
  const [justCompleted, setJustCompleted] = useState(false)

  useEffect(() => {
    if (lesson) {
      startLesson({ lessonId: lesson.id, moduleId: lesson.moduleId, level: lesson.level })
    }
    // Only re-run when navigating to a different lesson.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id])

  useEffect(() => {
    if (!lesson || !autoPlayPronunciation) return
    const firstExample = lesson.examples[0]?.de
    if (!firstExample) return
    // Autoplay is opt-in via Settings; failures are silent by design (see speechService).
    speechService.speak(firstExample, { language: GERMAN_LOCALE, rate: speechRate })
    // Only re-run when navigating to a different lesson.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.id, autoPlayPronunciation])

  const practiceWords = useMemo(() => {
    if (!lesson) return []
    const fromExamples = lesson.examples.map((example) => example.de)
    const fromVocab = lesson.vocabulary.map((item) => item.word)
    return Array.from(new Set([...fromVocab, ...fromExamples]))
  }, [lesson])

  const relatedRules = useMemo(() => (lesson ? getGrammarRulesForLesson(lesson.id) : []), [lesson])

  const module = lesson ? getModuleById(lesson.moduleId) : undefined

  if (!lessonId || !level || !lesson) {
    return <Navigate to="/levels" replace />
  }

  function handleCompleteLesson() {
    if (!lesson) return
    completeLesson({
      lessonId: lesson.id,
      moduleId: lesson.moduleId,
      level: lesson.level,
      accuracy: exerciseAccuracy ?? 0,
    })
    setJustCompleted(true)
  }

  const showCompleted = isCompleted || justCompleted

  const hasGrammar = Boolean((lesson.grammarTopics && lesson.grammarTopics.length > 0) || lesson.adjectiveComparisons)
  const hasPronunciation = Boolean((lesson.pronunciationTips && lesson.pronunciationTips.length > 0) || practiceWords.length > 0)
  const hasDialogues = Boolean(lesson.dialogues && lesson.dialogues.length > 0)
  const hasMistakes = Boolean(lesson.commonMistakes && lesson.commonMistakes.length > 0)
  const arabicNotes = getContrastiveNotes(lesson.id)

  // The rail only lists sections this lesson actually has.
  const sections: LessonSectionLink[] = [
    { id: 'lesson-objectives', label: 'الأهداف' },
    { id: 'lesson-explanation', label: 'الشرح' },
    ...(hasGrammar ? [{ id: 'lesson-grammar', label: 'القاعدة' }] : []),
    ...(lesson.interactiveDiagram ? [{ id: 'lesson-diagram', label: 'اكتشف القاعدة' }] : []),
    ...(lesson.examples.length > 0 ? [{ id: 'lesson-examples', label: 'أمثلة' }] : []),
    ...(lesson.vocabulary.length > 0 ? [{ id: 'lesson-vocabulary', label: 'المفردات' }] : []),
    ...(hasDialogues ? [{ id: 'lesson-dialogues', label: 'محادثة' }] : []),
    ...(hasPronunciation ? [{ id: 'lesson-pronunciation', label: 'النطق' }] : []),
    ...(lesson.exercises.length > 0 ? [{ id: 'lesson-exercises', label: 'التمارين' }] : []),
    ...(arabicNotes.length > 0 ? [{ id: 'lesson-arabic', label: 'للناطقين بالعربية' }] : []),
    ...(hasMistakes ? [{ id: 'lesson-mistakes', label: 'أخطاء شائعة' }] : []),
    { id: 'lesson-complete', label: 'الإكمال' },
  ]

  return (
    <div className="pb-6">
      <LessonHero lesson={lesson} moduleTitleAr={module?.titleAr} completed={showCompleted} />

      <LessonSectionNav sections={sections} />

      <div className="pt-6">
        <div className="min-w-0 space-y-10">
          {/* Objectives */}
          <Band aria-labelledby="lesson-objectives" tone="soft" hue="teal" className="space-y-4">
            <SectionHeading id="lesson-objectives" icon={ListChecks} titleAr="أهداف الدرس" hue="teal" art="idea" />
            <Card tone="tint">
              <ul dir="rtl" className="space-y-3 p-4 sm:p-5">
                {lesson.objectivesAr.map((objective, index) => (
                  <li key={index} className="flex items-start gap-3 leading-8 text-ink">
                    <Check size={18} className="mt-2 shrink-0 text-accent" strokeWidth={2.6} aria-hidden="true" />
                    <InlineMarkup text={objective} />
                  </li>
                ))}
              </ul>
            </Card>
            <CanDoList lessonId={lesson.id} />
          </Band>

          {/* Explanation: Arabic prose that explains the German concept */}
          <Band aria-labelledby="lesson-explanation" tone="plain" hue="violet" className="space-y-4">
            <SectionHeading id="lesson-explanation" icon={BookOpen} titleAr="الشرح" hue="violet" />
            <LessonExplanation sections={lesson.explanation} />
          </Band>

          {/* Visual grammar */}
          {hasGrammar ? (
            <Band aria-labelledby="lesson-grammar" tone="outline" hue="violet" className="space-y-4">
              <SectionHeading id="lesson-grammar" icon={Sparkles} titleAr="القاعدة النحوية" hue="violet" art="grammar" />
              <div className="space-y-4">
                {lesson.grammarTopics?.map((topic) => <GrammarTopicCard key={topic.id} topic={topic} />)}
                {lesson.adjectiveComparisons ? <ComparisonLadder adjectives={lesson.adjectiveComparisons} /> : null}
              </div>
              <RelatedGrammarRules rules={relatedRules} />
            </Band>
          ) : (
            <RelatedGrammarRules rules={relatedRules} />
          )}

          {/* Interactive diagram: discover the rule visually before drilling examples */}
          {lesson.interactiveDiagram ? (
            <Band aria-labelledby="lesson-diagram" tone="soft" hue="sky" className="space-y-4">
              <SectionHeading id="lesson-diagram" icon={MousePointerClick} titleAr="اكتشف القاعدة بصرياً" hue="sky" art="home" />
              <InteractiveDiagram scene={lesson.interactiveDiagram} />
            </Band>
          ) : null}

          {/* Examples */}
          {lesson.examples.length > 0 ? (
            <Band aria-labelledby="lesson-examples" tone="plain" hue="marigold" className="space-y-4">
              <SectionHeading id="lesson-examples" icon={Languages} titleAr="أمثلة" hue="marigold" art="greeting" />
              <Card>
                <div className="divide-y divide-border">
                  {lesson.examples.map((example, index) => (
                    <ExampleSentence key={index} de={example.de} ar={example.ar} />
                  ))}
                </div>
              </Card>
            </Band>
          ) : null}

          {/* Vocabulary */}
          {lesson.vocabulary.length > 0 ? (
            <Band aria-labelledby="lesson-vocabulary" tone="soft" hue="coral" className="space-y-4">
              <SectionHeading id="lesson-vocabulary" icon={BookOpen} titleAr="المفردات" hue="coral" art="cards" />
              <p dir="rtl" className="text-sm text-ink-muted">
                اضغط على البطاقة لترى المعنى، وعلى السماعة لتسمع النطق.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                {lesson.vocabulary.map((item) => (
                  <FlipVocabularyCard key={item.id} item={item} />
                ))}
              </div>
            </Band>
          ) : null}

          {/* Practical-usage dialogues */}
          {hasDialogues ? (
            <Band aria-labelledby="lesson-dialogues" tone="soft" hue="rose" className="space-y-4">
              <SectionHeading id="lesson-dialogues" icon={MessageCircle} titleAr="محادثة عملية" hue="rose" art="phone" />
              <div className="grid gap-4 xl:grid-cols-2">
                {lesson.dialogues?.map((dialogue) => <DialogueDisplay key={dialogue.id} dialogue={dialogue} />)}
              </div>
            </Band>
          ) : null}

          {/* Pronunciation practice */}
          {hasPronunciation ? (
            <Band aria-labelledby="lesson-pronunciation" tone="outline" hue="sky" className="space-y-4">
              <SectionHeading id="lesson-pronunciation" icon={Volume2} titleAr="نصائح النطق والتدرّب" hue="sky" art="speak" />
              {lesson.pronunciationTips && lesson.pronunciationTips.length > 0 ? (
                <PronunciationTips tips={lesson.pronunciationTips} />
              ) : null}
              {practiceWords.length > 0 ? (
                <Card tone="tint">
                  <div className="space-y-3 p-4 sm:p-5">
                    <p dir="rtl" className="text-sm text-ink-muted">
                      اضغط على أي كلمة أو جملة للاستماع إلى نطقها.
                    </p>
                    <div className="flex flex-wrap gap-2" dir="ltr">
                      {practiceWords.map((word) => (
                        <GermanWord
                          key={word}
                          word={word}
                          size="sm"
                          className="rounded-md border border-border-strong bg-surface px-2.5 py-1.5"
                        />
                      ))}
                    </div>
                  </div>
                </Card>
              ) : null}
            </Band>
          ) : null}

          {/* Exercises */}
          {lesson.exercises.length > 0 ? (
            <Band aria-labelledby="lesson-exercises" tone="soft" hue="leaf" className="space-y-4">
              <SectionHeading id="lesson-exercises" icon={Dumbbell} titleAr="التمارين" hue="leaf" art="write" />
              <ExerciseRunner exercises={lesson.exercises} onComplete={setExerciseAccuracy} />
            </Band>
          ) : null}

          {/* Where Arabic and German differ */}
          {arabicNotes.length > 0 ? (
            <Band aria-labelledby="lesson-arabic" tone="outline" hue="teal" className="space-y-4">
              <SectionHeading id="lesson-arabic" icon={Globe} titleAr="للناطقين بالعربية" hue="teal" art="globe" />
              <ArabicSpeakerNotes notes={arabicNotes} />
            </Band>
          ) : null}

          {/* Common mistakes */}
          {hasMistakes ? (
            <Band aria-labelledby="lesson-mistakes" tone="soft" hue="marigold" className="space-y-4">
              <SectionHeading id="lesson-mistakes" icon={AlertTriangle} titleAr="أخطاء شائعة" hue="marigold" art="question" />
              <Card>
                <CommonMistakesList mistakes={lesson.commonMistakes ?? []} />
              </Card>
            </Band>
          ) : null}

          {/* Completion */}
          <Band aria-labelledby="lesson-complete" tone="soft" hue="marigold" className="space-y-4">
            <SectionHeading id="lesson-complete" icon={CheckCircle2} titleAr="المراجعة والإكمال" hue="marigold" art="trophy" />
            <Card tone={showCompleted ? 'surface' : 'brand'}>
              <div dir="rtl" className="flex flex-col items-center gap-4 px-5 py-8 text-center">
                <Illustration scene={showCompleted ? 'trophy' : 'owl'} className="art-bob h-32 w-40" />
                {showCompleted ? (
                  <>
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success text-success-foreground">
                      <Check size={28} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <p className="font-sans text-xl font-bold text-ink">أحسنت! لقد أكملت هذا الدرس.</p>
                    <NextInPlan stepKey={`lesson:${lesson.id}`} />
                  </>
                ) : (
                  <>
                    <p className="max-w-[46ch] text-ink-muted">
                      راجع أهداف الدرس أعلاه، ثم أكمل التمارين لإنهاء هذا الدرس بثقة.
                    </p>
                    <Button
                      size="lg"
                      onClick={handleCompleteLesson}
                      disabled={lesson.exercises.length > 0 && exerciseAccuracy === null}
                      icon={<CheckCircle2 size={18} aria-hidden="true" />}
                    >
                      إكمال الدرس
                    </Button>
                    {lesson.exercises.length > 0 && exerciseAccuracy === null ? (
                      <p className="text-sm text-ink-muted">أكمل التمارين أعلاه أولاً لتفعيل هذا الزر.</p>
                    ) : null}
                  </>
                )}
              </div>
            </Card>
          </Band>
        </div>
      </div>
    </div>
  )
}
