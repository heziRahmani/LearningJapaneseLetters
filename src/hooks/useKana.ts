import { useContext } from "react";
import { KanaContext } from "../context/KanaContext";

export function useKana() {
  const context = useContext(KanaContext);

  if (context === undefined) {
    throw new Error("useKana must be used within a KanaProvider");
  }

  return context;
}
