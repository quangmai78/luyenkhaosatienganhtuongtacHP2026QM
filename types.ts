
export interface Option {
  text: string;
}

export interface QuizQuestion {
  questionNumber: number;
  type: 'pronunciation' | 'dialogue-ordering' | 'multiple-choice' | 'advertisement-cloze' | 'cloze-test' | 'reading-comprehension' | 'sentence-transformation' | 'sentence-combination';
  difficulty: 'recognition' | 'comprehension' | 'application';
  instruction: string;
  content: string; // This can be the question sentence, passage, or dialogue lines as a JSON string
  options: Option[];
  correctAnswerIndex: number;
  explanation: string; // Explanation in Vietnamese
}

export interface UserAnswer {
  questionIndex: number;
  answerIndex: number;
  isCorrect: boolean;
}
