import { useState, type ReactNode } from "react";
import { KanaContext, type ScriptType } from "./KanaContext";
import type { Kana } from "../Types/kanaObject";
import { hiragana } from "../data/Hirigana";
import { katakana } from "../data/Katakana";
import { romaji } from "../data/Romagi";

interface KanaProviderProps {
  children: ReactNode;
}

export function KanaProvider({ children }: KanaProviderProps) {
  const [selectedScript, setSelectedScript] = useState<ScriptType>("hiragana");

  const [selectedLetters, setSelectedLetters] = useState<string[]>([]);

  if (
    hiragana.length !== katakana.length ||
    hiragana.length !== romaji.length
  ) {
    throw new Error("Kana arrays must have equal lengths");
  }
  const kanaList: Kana[] = hiragana.map((character, index) => ({
    id: index + 1,
    hiragana: character,
    katakana: katakana[index]!,
    romaji: romaji[index]!,
  }));

  return (
    <KanaContext.Provider
      value={{
        selectedScript,
        setSelectedScript,
        selectedLetters,
        setSelectedLetters,
        kanaList,
      }}>
      {children}
    </KanaContext.Provider>
  );
}
