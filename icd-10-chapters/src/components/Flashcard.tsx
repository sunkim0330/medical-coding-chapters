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

    if (correctTitle.includes(input) || input === correctRange) {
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
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="relative w-96 bg-white border border-gray-300 rounded-lg shadow-lg p-6 flex flex-col gap-7">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-6 left-0 right-0 border-t border-blue-300"></div>
          <div className="absolute top-12 left-0 right-0 border-t border-gray-200"></div>
          <div className="absolute top-20 left-0 right-0 border-t border-gray-200"></div>
          <div className="absolute top-28 left-0 right-0 border-t border-gray-200"></div>
          <div className="absolute top-36 left-0 right-0 border-t border-gray-200"></div>
          <div className="absolute top-44 left-0 right-0 border-t border-gray-200"></div>
          <div className="absolute top-52 left-0 right-0 border-t border-gray-200"></div>
        </div>

        <div className="flashcard-content z-10 text-center mt-7">
          <h2 className="text-xl font-bold mb-4 text-gray-800">
            Chapter {currentCard.chapter}
          </h2>

          <input
            type="text"
            placeholder="Type chapter name or code range"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                checkAnswer();
              }
              if (e.key === "ArrowRight") {
                nextCard();
              }
            }}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-center text-center"
          />
        </div>

        <div className="flashcard-buttons z-10 flex justify-between items-center">
          <button
            onClick={checkAnswer}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Check
          </button>
          <button
            onClick={nextCard}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          >
            Next
          </button>
        </div>

        {feedback && (
          <p className="z-10 text-sm font-medium text-gray-700 text-center">
            {feedback}
          </p>
        )}
      </div>
    </div>
  );
}
