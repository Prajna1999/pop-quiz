import React, { useEffect, useRef } from "react";
import rough from "roughjs"

export default function SquigglyCard({ children }) {
    const svgRef = useRef(null);

    useEffect(() => {
        svgRef.current.innerHTML = "";
        const rc = rough.svg(svgRef.current);
        const node = rc.rectangle(10, 10, 280, 160, {
            roughness: 2,
            bowing: 1.5,
            stroke: "#333",
            fill: "#dff9fb",
            fillStyle: "cross-hatch"
        });
        svgRef.current.appendChild(node);
    }, []);

    return (
        <div style={{ position: "relative", width: 300, height: 180 }}>
            <svg
                ref={svgRef}
                width="300"
                height="180"
                style={{ position: "absolute", top: 0, left: 0, zIndex: 0 }}
            />
            <div
                style={{
                    position: "absolute",
                    top: 20,
                    left: 20,
                    right: 20,
                    bottom: 20,
                    fontFamily: "Comic Sans MS, Chalkboard, sans-serif",
                    fontSize: "16px",
                    zIndex: 1
                }}
            >
                {children}
            </div>
        </div>
    );
}
