import { createContext, useContext } from "react";

export const CursorContext = createContext({
  hovered: false,
  setHovered: () => {},
  cursorText: "",
  setCursorText: () => {},
  hoverProps: () => ({}),
});

export const useCursor = () => useContext(CursorContext);
