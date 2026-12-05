type HangmanWordProps = {
    guessedLetters: string[]
    wordToGuess: string
    reveal?: boolean
}

export function HangmanWord({ guessedLetters, wordToGuess, reveal = false }:
HangmanWordProps) {
    return (
        <div 
            style={{ 
                display: "flex", 
                gap: ".25em", 
                fontSize: "6rem", 
                fontWeight: "bold", 
                textTransform: "uppercase", 
                fontFamily: "monospace" 
            }}
        >
            {wordToGuess.split("").map((letter, index) => {
                const lowerLetter = letter.toLowerCase()
                const isLetter = /^[a-z]$/.test(lowerLetter)
                const isSpace = letter === " "

                return (
                    <span 
                        style={{ 
                            borderBottom: isSpace ? "none" : ".1em solid black",
                            minWidth: isSpace ? "0.5em" : "auto"
                        }} 
                        key={index}
                    >
                        <span 
                            style={{
                                visibility: !isLetter || guessedLetters.includes(lowerLetter) || reveal
                                    ? "visible"
                                    : "hidden",
                                color: isLetter && !guessedLetters.includes(lowerLetter) && reveal 
                                    ? "red" 
                                    : "black"
                            }}
                        >
                            {letter}
                        </span>
                    </span>
                )
            })}
        </div>
    )
}