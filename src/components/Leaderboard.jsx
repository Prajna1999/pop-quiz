import React from "react";
import SquigglyCard from "./SquigglyCard";

export default function Leaderboard({ players }) {
    return (
        <SquigglyCard>
            <h3>🏆 Leaderboard</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {players
                    .sort((a, b) => b.score - a.score)
                    .map((p, i) => (
                        <li
                            key={p.name}
                            style={{
                                fontSize: "18px",
                                margin: "6px 0",
                                fontWeight: i === 0 ? "bold" : "normal",
                            }}
                        >
                            {i + 1}. {p.name} — {p.score} pts
                        </li>
                    ))}
            </ul>
        </SquigglyCard>
    );
}
