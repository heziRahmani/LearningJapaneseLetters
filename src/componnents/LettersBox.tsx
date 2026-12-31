import { Box } from "@mui/material";
import { useKana } from "../hooks/useKana";
import "../css/lettersBox.css";

interface LettersBoxProps {
  activeId: number;
  onSelect: (id: number) => void;
}

// Positions follow the order of the arrays in src/data
const groups = [
  { title: "Basic letters", start: 0, end: 46, columns: 5 },
  { title: "Letters with marks", start: 46, end: 71, columns: 5 },
  { title: "Combinations", start: 71, end: 104, columns: 3 },
];

const vowels = "aiueo";

// In the 5-column chart, every letter sits under its vowel (ya, yu, yo leave gaps)
function getColumn(romaji: string, columns: number) {
  if (columns !== 5) return undefined;
  return Math.max(vowels.indexOf(romaji.slice(-1)), 0) + 1;
}

export default function LettersBox({ activeId, onSelect }: LettersBoxProps) {
  const { kanaList, selectedScript } = useKana();

  return (
    <Box id='lettersBox'>
      {groups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          <div
            className='lettersGrid'
            style={{ gridTemplateColumns: `repeat(${group.columns}, 1fr)` }}>
            {kanaList.slice(group.start, group.end).map((kana) => (
              <button
                key={kana.id}
                type='button'
                className='letterCell'
                style={{ gridColumn: getColumn(kana.romaji, group.columns) }}
                aria-pressed={kana.id === activeId}
                onClick={() => onSelect(kana.id)}>
                <span className='letterKana' lang='ja'>
                  {kana[selectedScript]}
                </span>
                <span className='letterRomaji'>{kana.romaji}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </Box>
  );
}
