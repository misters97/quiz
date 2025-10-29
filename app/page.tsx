"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, RotateCcw, Trophy, BookOpen, Menu, X } from "lucide-react"
import { quizQuestions } from "@/lib/quiz-data"
import Image from "next/image"

interface QuizResult {
  questionId: number
  selectedAnswer: number
  isCorrect: boolean
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export default function QuizPage() {
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof quizQuestions>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [quizResults, setQuizResults] = useState<QuizResult[]>([])
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [showReviewMenu, setShowReviewMenu] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (hasStarted && shuffledQuestions.length === 0) {
      setShuffledQuestions(shuffleArray(quizQuestions))
    }
  }, [hasStarted, shuffledQuestions.length])

  const handleAnswerSelect = (answerIndex: number) => {
    if (!showResult) {
      setSelectedAnswer(answerIndex)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    const isCorrect = selectedAnswer === shuffledQuestions[currentQuestion].correctAnswer
    const result: QuizResult = {
      questionId: currentQuestion,
      selectedAnswer,
      isCorrect,
    }

    const updatedResults = [...quizResults, result]
    setQuizResults(updatedResults)
    setShowResult(true)

    localStorage.setItem("quizResults", JSON.stringify(updatedResults))
  }

  const handleNextQuestion = () => {
    if (currentQuestion < shuffledQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizCompleted(true)
      const finalResults = {
        results: quizResults,
        completedAt: new Date().toISOString(),
        score: quizResults.filter((r) => r.isCorrect).length,
        total: shuffledQuestions.length,
      }
      localStorage.setItem("lastQuizCompletion", JSON.stringify(finalResults))
    }
  }

  const handleGoToQuestion = (questionIndex: number) => {
    setCurrentQuestion(questionIndex)
    setShowReviewMenu(false)
  }

  const handleRestartQuiz = () => {
    setShuffledQuestions([])
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setQuizResults([])
    setQuizCompleted(false)
    setHasStarted(false)
  }

  const correctAnswers = quizResults.filter((r) => r.isCorrect).length
  const progress = ((currentQuestion + 1) / shuffledQuestions.length) * 100

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center animate-pulse">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <p className="mt-4 text-muted-foreground">Cargando...</p>
        </div>
      </div>
    )
  }

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-xl">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-4xl font-bold text-balance">Quiz de Educación Vial</CardTitle>
            <CardDescription className="text-lg text-pretty">
              Pon a prueba tus conocimientos sobre seguridad vial, señales de tránsito, normas de circulación y primeros
              auxilios. Este quiz contiene {quizQuestions.length} preguntas basadas en el manual oficial de educación
              vial.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3 text-center">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{quizQuestions.length}</div>
                <div className="text-sm text-muted-foreground">Preguntas</div>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">4</div>
                <div className="text-sm text-muted-foreground">Opciones</div>
              </div>
              <div className="p-4 bg-amber-50 rounded-lg">
                <div className="text-3xl font-bold text-amber-600">🔀</div>
                <div className="text-sm text-muted-foreground">Aleatorio</div>
              </div>
            </div>
            <Button onClick={() => setHasStarted(true)} className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700">
              Comenzar Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (quizCompleted) {
    const percentage = Math.round((correctAnswers / shuffledQuestions.length) * 100)
    const passed = percentage >= 70

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-xl">
          <CardHeader className="text-center space-y-4">
            <div
              className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center ${
                passed ? "bg-green-100" : "bg-amber-100"
              }`}
            >
              <Trophy className={`w-12 h-12 ${passed ? "text-green-600" : "text-amber-600"}`} />
            </div>
            <CardTitle className="text-3xl font-bold">{passed ? "¡Felicitaciones!" : "¡Buen intento!"}</CardTitle>
            <CardDescription className="text-lg">
              {passed ? "Has aprobado el quiz de educación vial" : "Necesitas repasar algunos conceptos"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-2">
              <div className="text-6xl font-bold text-blue-600">{percentage}%</div>
              <div className="text-muted-foreground">
                {correctAnswers} de {shuffledQuestions.length} respuestas correctas
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-green-600 font-medium">Correctas: {correctAnswers}</span>
                <span className="text-red-600 font-medium">
                  Incorrectas: {shuffledQuestions.length - correctAnswers}
                </span>
              </div>
              <Progress value={percentage} className="h-3" />
            </div>

            <div className="grid gap-3 max-h-96 overflow-y-auto p-4 bg-muted/30 rounded-lg">
              {quizResults.map((result, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-lg border">
                  {result.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium line-clamp-2">
                      {shuffledQuestions[result.questionId].question}
                    </div>
                    {!result.isCorrect && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Respuesta correcta:{" "}
                        {
                          shuffledQuestions[result.questionId].options[
                            shuffledQuestions[result.questionId].correctAnswer
                          ]
                        }
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Button onClick={handleRestartQuiz} className="w-full h-12 bg-blue-600 hover:bg-blue-700">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reintentar Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Safety check: ensure shuffledQuestions is populated
  if (shuffledQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="mx-auto w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center animate-pulse">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <p className="mt-4 text-muted-foreground">Preparando preguntas...</p>
        </div>
      </div>
    )
  }

  const question = shuffledQuestions[currentQuestion]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 py-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="text-sm px-4 py-2">
              Pregunta {currentQuestion + 1} de {shuffledQuestions.length}
            </Badge>
            {quizResults.length > 0 && (
              <Button variant="outline" size="sm" onClick={() => setShowReviewMenu(!showReviewMenu)} className="gap-2">
                <Menu className="w-4 h-4" />
                Revisar
              </Button>
            )}
          </div>
          <Badge variant="outline" className="text-sm px-4 py-2">
            {correctAnswers} correctas
          </Badge>
        </div>

        {showReviewMenu && (
          <Card className="shadow-lg border-2 border-blue-200">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Preguntas Respondidas</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setShowReviewMenu(false)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <CardDescription>Revisa tus respuestas anteriores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 max-h-96 overflow-y-auto">
                {quizResults.map((result, index) => (
                  <button
                    key={index}
                    onClick={() => handleGoToQuestion(result.questionId)}
                    className={`
                      w-full p-3 text-left rounded-lg border-2 transition-all hover:shadow-md
                      ${result.isCorrect ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}
                      ${currentQuestion === result.questionId ? "ring-2 ring-blue-500" : ""}
                    `}
                  >
                    <div className="flex items-start gap-3">
                      {result.isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-muted-foreground mb-1">
                          Pregunta {result.questionId + 1}
                        </div>
                        <div className="text-sm font-medium line-clamp-2">
                          {shuffledQuestions[result.questionId].question}
                        </div>
                        {!result.isCorrect && (
                          <div className="text-xs text-muted-foreground mt-2 space-y-1">
                            <div className="text-red-600">
                              Tu respuesta: {shuffledQuestions[result.questionId].options[result.selectedAnswer]}
                            </div>
                            <div className="text-green-600">
                              Correcta:{" "}
                              {
                                shuffledQuestions[result.questionId].options[
                                  shuffledQuestions[result.questionId].correctAnswer
                                ]
                              }
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress */}
        <div className="space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="text-xs text-muted-foreground text-right">{Math.round(progress)}% completado</div>
        </div>

        {/* Question Card */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl leading-relaxed text-balance">{question.question}</CardTitle>
            {question.category && (
              <Badge variant="secondary" className="w-fit">
                {question.category}
              </Badge>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {question.image && (
              <div className="flex justify-center my-6">
                <div className="relative w-full max-w-md aspect-square rounded-lg overflow-hidden border-2 border-border shadow-md">
                  <Image
                    src={question.image || "/placeholder.svg"}
                    alt="Señal de tránsito"
                    fill
                    className="object-contain p-4 bg-white"
                    priority
                  />
                </div>
              </div>
            )}

            <div className="grid gap-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === question.correctAnswer
                const showCorrect = showResult && isCorrect
                const showIncorrect = showResult && isSelected && !isCorrect

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={`
                      w-full p-4 text-left rounded-lg border-2 transition-all
                      ${!showResult && !isSelected && "border-border hover:border-blue-300 hover:bg-blue-50"}
                      ${!showResult && isSelected && "border-blue-600 bg-blue-50"}
                      ${showCorrect && "border-green-600 bg-green-50"}
                      ${showIncorrect && "border-red-600 bg-red-50"}
                      ${showResult && !isSelected && !isCorrect && "opacity-50"}
                      disabled:cursor-not-allowed
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5
                        ${!showResult && isSelected && "border-blue-600 bg-blue-600"}
                        ${!showResult && !isSelected && "border-muted-foreground"}
                        ${showCorrect && "border-green-600 bg-green-600"}
                        ${showIncorrect && "border-red-600 bg-red-600"}
                      `}
                      >
                        {showCorrect && <CheckCircle2 className="w-4 h-4 text-white" />}
                        {showIncorrect && <XCircle className="w-4 h-4 text-white" />}
                        {!showResult && isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <span className="flex-1 text-pretty leading-relaxed">{option}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            {showResult && (
              <div
                className={`p-4 rounded-lg ${
                  selectedAnswer === question.correctAnswer
                    ? "bg-green-50 border border-green-200"
                    : "bg-red-50 border border-red-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  {selectedAnswer === question.correctAnswer ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="font-medium mb-1">
                      {selectedAnswer === question.correctAnswer ? "¡Correcto!" : "Incorrecto"}
                    </div>
                    <div className="text-sm text-muted-foreground text-pretty">{question.explanation}</div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-4">
              {!showResult ? (
                <Button
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700"
                >
                  Confirmar Respuesta
                </Button>
              ) : (
                <Button onClick={handleNextQuestion} className="w-full h-12 bg-blue-600 hover:bg-blue-700">
                  {currentQuestion < shuffledQuestions.length - 1 ? "Siguiente Pregunta" : "Ver Resultados"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
