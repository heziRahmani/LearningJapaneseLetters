import { Box, Button, Container } from "@mui/material";
import "../css/navBar.css";
import { useKana } from "../hooks/useKana";

interface NavBarProps {
  design: "notebook" | "modern";
  onDesignChange: (design: "notebook" | "modern") => void;
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
}

export function NavBar({
  design,
  onDesignChange,
  theme,
  onThemeChange,
}: NavBarProps) {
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
      <Box id='displayOptions'>
        <Button
          variant='text'
          id='designSwitch'
          onClick={() => onDesignChange(otherDesign)}>
          {otherDesign === "modern" ? "Modern design" : "Notebook design"}
        </Button>
        <Button
          variant='text'
          id='themeSwitch'
          onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </Button>
      </Box>
    </Container>
  );
}
