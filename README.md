# Hangmon

A Pokémon-themed Hangman web game built with **React**, **TypeScript**, and **Vite**. Players guess the names of all 1028 Pokémon using either a physical keyboard or the interactive on-screen keypad.The experience is complete with pixel-art sprites and official Pokémon audio cries from PokéAPI.

## Live Demo
🔗 **[Play Hangmon Live](https://hangmon-tau.vercel.app/)**

## Features
* **Complete Pokémon Dataset:** The pool of possible words spans across every Pokémon species from all generations (1-9, including the gen 10 starter Pokémon).
* **Smart Character & Punctuation Parsing:** Automatically renders spaces (`Iron Hands`), hyphens (`Ho-Oh`), numbers (`Porygon2`), punctuation (`Mr. Mime`, `Type: Null`), and gender symbols (`Nidoran♀`, `Nidoran♂`) without requiring user input.
* **Dynamic PokéAPI Integration:** Fetches crisp 2D pixel sprites (`image-rendering: pixelated`) and official `.ogg` audio cries upon round completion, with custom slug normalization for multi-form Pokémon (e.g., `Mimikyu`, `Deoxys`).
* **Interactive Audio & Visual Feedback:** Plays the Pokémon's official cry on a win, plays a classic flee sound effect on a loss, and displays game-inspired result banners.
* **Dual Input Support:** Seamless play via physical keyboard listeners (`a–z` to guess, `Enter` to start a new round) or clickable on-screen buttons (mobile support coming soon).

## Tech Stack
* **Frontend:** React, TypeScript, Vite
* **Styling:** CSS3, CSS Modules
* **External API:** [PokéAPI](https://pokeapi.co)

## Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd Hangmon
