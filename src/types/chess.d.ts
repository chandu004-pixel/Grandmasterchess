export type PieceType = 'p' | 'r' | 'n' | 'b' | 'q' | 'k';
export type PieceColor = 'w' | 'b';

export interface Piece {
  type: PieceType;
  color: PieceColor;
}

export type GameStatus = 
    | "White to Move" 
    | "Black to Move" 
    | "Checkmate! White Wins!"
    | "Checkmate! Black Wins!"
    | "Stalemate! It's a Draw!"
    | "White Wins on Time!" 
    | "Black Wins on Time!";

export interface CastlingRights {
    w: { k: boolean; q: boolean };
    b: { k: boolean; q: boolean };
}
