import React, { useEffect, useRef } from "react";
import rough from "roughjs"

export default function SquigglyButton({ children, onClick }) {
    const svgRef = useRef(null);

    useEffect(() => {
        svgRef.current.innerHTML = ""; // clear old drawings
        const rc = rough.svg(svgRef.current);
        const node = rc.rectangle(5, 5, 190, 60, {
            roughness: 2.5,
            bowing: 3,
            stroke: "#333",
            strokeWidth: 2,
            fill: "#fce38a",
            fillStyle: "zigzag"
        });
        svgRef.current.appendChild(node);
    }, []);

    return (
        <div
            style={{
                display: "inline-block",
                cursor: "pointer",
                position: "relative",
                width: 200,
                height: 70
            }}
            onClick={onClick}
        >
            <svg
                ref={svgRef}
                width="200"
                height="70"
                style={{ position: "absolute", top: 0, left: 0, zIndex: 0 }}
            />
            <span
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "Comic Sans MS, Chalkboard, sans-serif",
                    fontSize: "18px",
                    fontWeight: "bold",
                    color: "#333",
                    zIndex: 1
                }}
            >
                {children}
            </span>
        </div>
    );
}
