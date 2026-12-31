import { hiragana } from "../data/Hirigana";
import { katakana } from "../data/Katakana";
import { romaji } from "../data/Romagi";

export interface Kana {
  id: number;
  hiragana: string;
  katakana: string;
  romaji: string;
}

export const kanaList: Kana[] = hiragana.map((character, index) => ({
  id: index + 1,
  hiragana: character,
  katakana: katakana[index]!,
  romaji: romaji[index]!,
}));
