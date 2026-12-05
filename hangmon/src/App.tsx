import { useCallback, useEffect, useState } from "react"
import words from "./wordList.json"
import { HangmanDrawing } from "./HangmanDrawing"
import { HangmanWord } from "./HangmanWord"
import { Keyboard } from "./Keyboard"
import "./App.css"

function getWord() {
  return words[Math.floor(Math.random() * words.length)]
}

const SPECIAL_API_NAMES: Record<string, string> = {
  "deoxys": "deoxys-normal",
  "wormadam": "wormadam-plant",
  "giratina": "giratina-altered",
  "shaymin": "shaymin-land",
  "basculin": "basculin-red-striped",
  "darmanitan": "darmanitan-standard",
  "tornadus": "tornadus-incarnate",
  "thundurus": "thundurus-incarnate",
  "landorus": "landorus-incarnate",
  "keldeo": "keldeo-ordinary",
  "meloetta": "meloetta-aria",
  "meowstic": "meowstic-male",
  "aegislash": "aegislash-shield",
  "pumpkaboo": "pumpkaboo-average",
  "gourgeist": "gourgeist-average",
  "zygarde": "zygarde-50",
  "oricorio": "oricorio-baile",
  "lycanroc": "lycanroc-midday",
  "wishiwashi": "wishiwashi-solo",
  "minior": "minior-red-meteor",
  "mimikyu": "mimikyu-disguised",
  "toxtricity": "toxtricity-amped",
  "eiscue": "eiscue-ice",
  "indeedee": "indeedee-male",
  "morpeko": "morpeko-full-belly",
  "urshifu": "urshifu-single-strike",
  "basculegion": "basculegion-male",
  "enamorus": "enamorus-incarnate",
  "oinkologne": "oinkologne-male",
  "maushold": "maushold-family-of-four",
  "squawkabilly": "squawkabilly-green-plumage",
  "palafin": "palafin-zero",
  "tatsugiri": "tatsugiri-curly",
  "dudunsparce": "dudunsparce-two-segment",
}

function getApiSlug(name: string) {
  if (SPECIAL_API_NAMES[name]) return SPECIAL_API_NAMES[name]

  return name
    .replace("♀", "-f")
    .replace("♂", "-m")
    .replace(/['.:]/g, "")
    .replace(/\s+/g, "-")
}


function App() {
  const [wordToGuess, setWordToGuess] = useState(getWord)
  const [guessedLetters, setGuessedLetters] = useState<string[]>([])

    const [spriteUrl, setSpriteUrl] = useState<string | null>(null)
    const [cryUrl, setCryUrl] = useState<string | null>(null)

    useEffect(() => {
    const slug = getApiSlug(wordToGuess)
    setSpriteUrl(null)
    setCryUrl(null)

    fetch(`https://pokeapi.co/api/v2/pokemon/${slug}`)
      .then(res => res.json())
      .then(data => {
        setSpriteUrl(data.sprites.front_default)
        setCryUrl(data.cries?.latest || null)
      })
      .catch(() => 
        setSpriteUrl(null))
        setCryUrl(null)
  }, [wordToGuess])



  const incorrectLetters = guessedLetters.filter(
    letter => !wordToGuess.includes(letter)
  )

  const isLoser = incorrectLetters.length >= 6
  const isWinner = wordToGuess
  .split("")
  .filter(char => char.match(/^[a-z]$/))
  .every(letter => guessedLetters.includes(letter))

  useEffect(() => {
    if (!isWinner || !cryUrl) return

    const audio = new Audio(cryUrl)
    audio.volume = 0.5
    audio.play().catch(() => {})
  }, [isWinner, cryUrl])

  useEffect(() => {
    if (!isLoser) return

    const audio = new Audio("/flee.mp3")
    audio.volume = 0.5
    audio.play().catch(() => {})
  }, [isLoser])

  const addGuessedLetter = useCallback(
    (letter: string) => {
    if (guessedLetters.includes(letter) || isLoser || isWinner) return

    setGuessedLetters(currentLetters => [...currentLetters, letter])
  },
   [guessedLetters, isWinner, isLoser]
)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key
      if (!key.match(/^[a-z]$/)) return

      e.preventDefault()
      addGuessedLetter(key)
    }

    document.addEventListener("keypress", handler)

    return () => {
      document.removeEventListener("keypress", handler)
    }
  }, [guessedLetters])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key
      if (key !== "Enter") return

      e.preventDefault()
      setGuessedLetters([])
      setWordToGuess(getWord())
    }

    document.addEventListener("keypress", handler)

    return () => {
      document.removeEventListener("keypress", handler)
    }
  }, [])
  
  return (
     <div
        style={{
          maxWidth: "800px",
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
          margin: "0 auto",
          alignItems: "center",
          transform: "scale(0.75)",
          transformOrigin: "top center"
       }}
      >
        <div style={{ fontSize: "1rem", textAlign: "center"}}>
          <img
            src="/hangmon-logo.png"
            alt="Hangmon"
            style={{
              width: "900px",
              height: "auto",
              marginTop: "110px",
              marginBottom: "-380px",
              }}
          />
      </div>

      <div style={{ minHeight: "3.5rem", marginTop: "20px", display: "flex", alignItems: "center" }}>
  {(isWinner || isLoser) && (
    <div
      className="result-banner"
      style={{ display: "flex", alignItems: "center", gap: "12px" }}
    >
      <span>
        {isWinner && `Woah! You caught a ${wordToGuess.toUpperCase()}! Press 'Enter' to play again.`}
        {isLoser && `Oh no! The wild ${wordToGuess.toUpperCase()} got away!  Press 'Enter' to play again.`}
      </span>
    </div>
  )}
</div>


        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "2rem" }}>
        <HangmanDrawing numberOfGuesses={incorrectLetters.length} />

        {spriteUrl && (isWinner || isLoser) && (
          <img
            src={spriteUrl}
            alt={wordToGuess}
            style={{
              width: "440px",
              height: "440px",
              objectFit: "contain",
              imageRendering: "pixelated",
            }}
          />
        )}
      </div>

        <HangmanWord 
          reveal={isLoser} 
          guessedLetters={guessedLetters} 
          wordToGuess={wordToGuess}
        />
        <div style={{ alignSelf: "stretch"}}>
          <Keyboard
          disabled={isWinner || isLoser} 
          activeLetters={guessedLetters.filter(letter => 
            wordToGuess.includes(letter)
          )}
            inactiveLetters={incorrectLetters}
            addGuessedLetter={addGuessedLetter}
           />
        </div>
      </div>
    )
  }

export default App
