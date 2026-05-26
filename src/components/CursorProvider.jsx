import { useState } from "react";
import { CursorContext } from "../hooks/useCursor";

export default function CursorProvider({ children }) {
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");

  const hoverProps = (text = "") => ({
    onMouseEnter: () => {
      setHovered(true);
      if (text) setCursorText(text);
    },
    onMouseLeave: () => {
      setHovered(false);
      setCursorText("");
    },
    "data-hover": "true",
  });

  return (
    <CursorContext.Provider value={{ hovered, setHovered, cursorText, setCursorText, hoverProps }}>
      {children}
    </CursorContext.Provider>
  );
}
