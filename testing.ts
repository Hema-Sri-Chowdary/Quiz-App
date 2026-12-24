
import { questions, calculateResults } from "./quiz.js";

function test(name: string, callback: () => void): void {
    try {
        callback();
        console.log("PASS:", name);
    } catch (error) {
        console.log("FAIL:", name, error);
    }
}

function check(condition: boolean): void {
    if (!condition) {
        throw new Error("Test failed");
    }
}

// 1. Positive: All answers correct
test("All correct answers", () => {
    const answers = new Map<number, number>();

    questions.forEach(q => answers.set(q.id, q.correctAnswer));

    const result = calculateResults(answers);

    check(result.score === questions.length);
});

// 2. Negative: All answers incorrect
test("All incorrect answers", () => {
    const answers = new Map<number, number>();

    questions.forEach(q => answers.set(q.id, (q.correctAnswer + 1) % q.options.length));

    const result = calculateResults(answers);

    check(result.score === 0);
});

// 3. Edge: No answers selected
test("Empty answers", () => {
    const result = calculateResults(new Map<number, number>());

    check(result.score === 0);
});

// 4. Edge: Only one answer selected
test("Partially answered quiz", () => {
    const answers = new Map<number, number>();

    answers.set(questions[0].id, questions[0].correctAnswer);

    const result = calculateResults(answers);

    check(result.score === 1);
});

// 5. Negative: Invalid option index
test("Invalid answer index", () => {
    const answers = new Map<number, number>();

    answers.set(questions[0].id, 99);

    const result = calculateResults(answers);

    check(result.score === 0);
});
