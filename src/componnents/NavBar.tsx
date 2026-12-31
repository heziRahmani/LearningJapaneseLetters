import { Box, Button, Container } from "@mui/material";
import "../css/navBar.css";
import { useKana } from "../hooks/useKana";

interface NavBarProps {
  design: "notebook" | "modern";
  onDesignChange: (design: "notebook" | "modern") => void;
}

export function NavBar({ design, onDesignChange }: NavBarProps) {
  const { selectedScript, setSelectedScript } = useKana();
  const otherDesign = design === "modern" ? "notebook" : "modern";

  return (
    <Container id='navBarContainer' component='header'>
      <h1>Learning Japanese letters</h1>
      <Box id='navBarOptions' role='group' aria-label='Script'>
        <Button
          variant='text'
          id='hiragana'
          aria-pressed={selectedScript === "hiragana"}
          onClick={() => setSelectedScript("hiragana")}>
          <span lang='ja'>あ</span> Hiragana
        </Button>
        <Button
          variant='text'
          id='katakana'
          aria-pressed={selectedScript === "katakana"}
          onClick={() => setSelectedScript("katakana")}>
          <span lang='ja'>ア</span> Katakana
        </Button>
      </Box>
      <Button
        variant='text'
        id='designSwitch'
        onClick={() => onDesignChange(otherDesign)}>
        Switch to {otherDesign} design
      </Button>
    </Container>
  );
}
