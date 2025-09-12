import { useState } from "react";
import icd10ChaptersJson from "../data/icd10Chapters.json";
import type { ICDChapter } from "../types";

const icd10Chapters: ICDChapter[] = icd10ChaptersJson as ICDChapter[];

export default function Flashcard() {
  const [currentCard, setCurrentCard] = useState<ICDChapter>(
    icd10Chapters[Math.floor(Math.random() * icd10Chapters.length)]
  );
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState("");

  const checkAnswer = () => {
    const correctTitle = currentCard.title.toLowerCase().trim();
    const correctRange = currentCard.range.toLowerCase().trim();
    const input = userInput.toLowerCase().trim();

    if (input === correctTitle || input === correctRange) {
      setFeedback("✅ Correct!");
    } else {
      setFeedback(
        `❌ Incorrect! Answer: ${currentCard.title} (${currentCard.range})`
      );
    }
  };

  const nextCard = () => {
    const randomCard =
      icd10Chapters[Math.floor(Math.random() * icd10Chapters.length)];
    setCurrentCard(randomCard);
    setUserInput("");
    setFeedback("");
  };

  return (
    <div className="flashcard-container flex justify-center items-center min-h-screen">
      <div
        className="flashcard-main w-[300px] h-[200px] border-4 border-red-600 rounded-lg shadow-lg p-8"
        style={{ backgroundColor: "#FAC0D5" }}
      >
        <div className="flashcard-header text-center mb-12">
          <h2 className="text-2xl font-bold mb-8 text-gray-800">
            Chapter {currentCard.chapter}
          </h2>

          <input
            type="text"
            placeholder="Type chapter name or code range"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            className="w-13/20 p-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 text-lg"
          />
        </div>

        <div className="flashcard-buttons flex justify-center gap-8 mt-8">
          <button
            onClick={checkAnswer}
            className="px-8 py-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium text-lg"
          >
            Check
          </button>
          <button
            onClick={nextCard}
            className="px-8 py-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-medium text-lg"
          >
            Next
          </button>
        </div>

        {feedback && (
          <p className="flashcard-feedback text-center text-lg font-medium text-gray-700">
            {feedback}
          </p>
        )}
      </div>
    </div>
  );
}
