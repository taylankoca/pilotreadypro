export function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function shuffleQuestionOptions<
  T extends { options: string[]; correctIndex: number },
>(question: T): T {
  const order = shuffle(question.options.map((_, i) => i));
  const newOptions = order.map((i) => question.options[i]);
  const newCorrectIndex = order.indexOf(question.correctIndex);
  return {
    ...question,
    options: newOptions,
    correctIndex: newCorrectIndex,
  };
}
