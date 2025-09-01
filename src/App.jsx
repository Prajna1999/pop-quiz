import React, { useState } from "react";
import QuizQuestion from "./components/QuizQuestion";
import Leaderboard from "./components/Leaderboard";
import SquigglyCard from "./components/SquigglyCard";
import SquigglyButton from "./components/SquigglyButton";

export default function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [players, setPlayers] = useState([
    { name: "Alice", score: 0 },
    { name: "Bob", score: 0 },
    { name: "Charlie", score: 0 },
  ]);
  const [finished, setFinished] = useState(false);

  const questions = [
    {
      text: "Which animal is known as the 'Ship of the Desert'?",
      options: ["Camel", "Elephant", "Horse", "Donkey"],
      correct: "Camel",
      points: 10,
    },
    {
      text: "What is the capital of Japan?",
      options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
      correct: "Tokyo",
      points: 10,
    },
    {
      text: "Which planet is called the Red Planet?",
      options: ["Earth", "Venus", "Mars", "Jupiter"],
      correct: "Mars",
      points: 10,
    },
  ];

  const handleSelect = (option) => {
    const current = questions[currentQ];
    const correct = option === current.correct;

    const randomIndex = Math.floor(Math.random() * players.length);
    const updated = [...players];

    if (correct) {
      updated[randomIndex].score += current.points;
    }

    setPlayers(updated);

    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        background: "#f6e58d",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",   // center horizontally
        justifyContent: "center", // center vertically
      }}
    >
      <h1 style={{ fontFamily: "Comic Sans MS, Chalkboard, sans-serif" }}>
        🎨 Fun Team Quiz
      </h1>

      {!finished ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr", // question on left, leaderboard on right
            gap: "30px",
            alignItems: "start",
            marginTop: "20px",
            width: "80%",
            maxWidth: "1000px",
          }}
        >
          {/* Left side: Question + Options */}
          <QuizQuestion
            question={questions[currentQ].text}
            options={questions[currentQ].options}
            onSelect={handleSelect}
          />

          {/* Right side: Leaderboard */}
          <Leaderboard players={players} />
        </div>
      ) : (
        <SquigglyCard>
          <h2>🎉 Quiz Finished!</h2>
          <Leaderboard players={players} />
          <div style={{ marginTop: "20px" }}>
            <SquigglyButton onClick={() => window.location.reload()}>
              Play Again
            </SquigglyButton>
          </div>
        </SquigglyCard>
      )}
    </div>
  );
}
