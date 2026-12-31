import { useState } from "react";
import { Box, Container } from "@mui/material";
import LettersBox from "../componnents/LettersBox";
import LetterCard from "../componnents/LetterCard";
import "../css/homePage.css";

export default function HomePage() {
  const [activeId, setActiveId] = useState(1);

  return (
    <Container id='kanaLetters' component='main'>
      <Box id='leftBox'>
        <LettersBox activeId={activeId} onSelect={setActiveId} />
      </Box>
      <Box id='rightBox'>
        <LetterCard activeId={activeId} onSelect={setActiveId} />
      </Box>
    </Container>
  );
}
