# **App Name**: Local Chess Titans

## Core Features:

- Board Initialization: Initialize the chess board in standard configuration (FEN: rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1).
- Turn Management: Implement manual turn-taking logic (White moves first, then Black). Display the current turn.
- Piece Selection and Move Highlighting: Highlight the selected piece's square with a subtle, vibrant inner box-shadow (e.g., gold or teal). Indicate valid target squares with a small, central, semi-transparent dot or a high-contrast ring outline (e.g., red or orange) for captures.
- Move Validation: Implement move validation logic for Pawn, Rook, and King.
- Move Execution and State Update: Update the board state when a valid move is executed and flip the turn.
- Python/Flask Endpoint Consideration: Include a note in the code comments explaining how a Python Flask/Cloud Function backend would be integrated for adding an AI opponent or server-side validation.

## Style Guidelines:

- Primary background: Deep Charcoal (#1F2937) for a modern, high-contrast dark mode.
- Light Squares: Warm, neutral cream (#F0D9B5) for a classic aesthetic.
- Dark Squares: Rich, muted wood tone (#B58863) for a classic aesthetic.
- White Pieces: Crisp white (#FFFFFF).
- Black Pieces: Deep Charcoal (#1F2937).
- Font: 'Inter' (sans-serif) for all text. Note: currently only Google Fonts are supported.
- Use custom, high-detail inline SVGs for all 12 pieces with a professional, solid-fill design.
- Center the board and frame it with a subtle border and a depth-adding box-shadow.
- Subtle animation on piece selection and valid move indication.