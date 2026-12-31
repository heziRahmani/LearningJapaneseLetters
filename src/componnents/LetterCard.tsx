import { Box, Button } from "@mui/material";
import { useKana } from "../hooks/useKana";
import "../css/letterCard.css";

interface LetterCardProps {
  activeId: number;
  onSelect: (id: number) => void;
}

export default function LetterCard({ activeId, onSelect }: LetterCardProps) {
  const { kanaList, selectedScript } = useKana();
  const kana = kanaList.find((item) => item.id === activeId);

  if (!kana) return null;

  const otherScript = selectedScript === "hiragana" ? "katakana" : "hiragana";
  const letter = kana[selectedScript];

  return (
    <Box id='letterCard'>
      <div
        className={letter.length > 1 ? "writingSquare isPair" : "writingSquare"}
        lang='ja'>
        <span>{letter}</span>
      </div>
      <div className='letterDetails' aria-live='polite'>
        <p className='letterSound'>{kana.romaji}</p>
        <p className='letterOther'>
          In {otherScript}: <span lang='ja'>{kana[otherScript]}</span>
        </p>
      </div>
      <div className='letterSteps'>
        <Button
          disabled={activeId === 1}
          onClick={() => onSelect(activeId - 1)}>
          Previous
        </Button>
        <Button
          disabled={activeId === kanaList.length}
          onClick={() => onSelect(activeId + 1)}>
          Next
        </Button>
      </div>
    </Box>
  );
}
