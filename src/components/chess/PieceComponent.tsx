import type React from 'react';
import type { Piece } from '@/types/chess';
import * as Pieces from './pieces/Svgs';

interface PieceComponentProps {
  piece: Piece;
}

const pieceMap = {
  w: { p: Pieces.WhitePawn, r: Pieces.WhiteRook, n: Pieces.WhiteKnight, b: Pieces.WhiteBishop, q: Pieces.WhiteQueen, k: Pieces.WhiteKing },
  b: { p: Pieces.BlackPawn, r: Pieces.BlackRook, n: Pieces.BlackKnight, b: Pieces.BlackBishop, q: Pieces.BlackQueen, k: Pieces.BlackKing },
};

const PieceComponent: React.FC<PieceComponentProps> = ({ piece }) => {
  if (!piece) return null;
  
  const PieceSvg = pieceMap[piece.color]?.[piece.type];

  const pieceClass = 'w-4/5 h-4/5 max-w-full max-h-full drop-shadow-[0_2px_2px_rgba(0,0,0,0.4)]';

  return PieceSvg ? <PieceSvg className={pieceClass} /> : null;
};

export default PieceComponent;
