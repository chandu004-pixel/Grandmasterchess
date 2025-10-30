export type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k';
export type PieceColor = 'w' | 'b';

export interface Piece {
  type: PieceType;
  color: PieceColor;
}

export type GameStatus = "White to Move" | "Black to Move" | "Checkmate" | "Stalemate" | "White Wins on Time!" | "Black Wins on Time!";
