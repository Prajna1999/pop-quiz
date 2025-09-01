import React from "react";
import SquigglyCard from "./SquigglyCard";
import SquigglyButton from "./SquigglyButton";

export default function QuizQuestion({ question, options, onSelect }) {
    return (
        <SquigglyCard>
            <h3 style={{ marginTop: 0 }}>❓ {question}</h3>
            <div style={{ display: "grid", gap: "12px", marginTop: "16px" }}>
                {options.map((opt, idx) => (
                    <SquigglyButton key={idx} onClick={() => onSelect(opt)}>
                        {opt}
                    </SquigglyButton>
                ))}
            </div>
        </SquigglyCard>
    );
}
