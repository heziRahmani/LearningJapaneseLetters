import { createContext } from "react";
import type { Kana } from "../Types/kanaObject";

export type ScriptType = "hiragana" | "katakana";

export interface KanaContextType {
  selectedScript: ScriptType;
  setSelectedScript: (script: ScriptType) => void;

  selectedLetters: string[];
  setSelectedLetters: (letters: string[]) => void;

  kanaList: Kana[];
}

export const KanaContext = createContext<KanaContextType | undefined>(
  undefined,
);
