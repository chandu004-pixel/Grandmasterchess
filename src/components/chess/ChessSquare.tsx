"use client";

import type React from 'react';
import { cn } from '@/lib/utils';
import type { Piece } from '@/types/chess';
import PieceComponent from './PieceComponent';

interface ChessSquareProps {
  piece: Piece | null;
  isLight: boolean;
  onClick: () => void;
  isSelected: boolean;
  isMove: boolean;
  isCapture: boolean;
}

const ChessSquare: React.FC<ChessSquareProps> = ({
  piece,
  isLight,
  onClick,
  isSelected,
  isMove,
  isCapture,
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'w-full h-full flex items-center justify-center cursor-pointer relative transition-shadow duration-200',
        isLight ? 'bg-chess-light' : 'bg-chess-dark',
        isSelected && 'shadow-[inset_0_0_0_5px_theme(colors.chess.selection)]',
      )}
      data-testid={`square-${isLight ? 'light' : 'dark'}`}
    >
      {piece && <PieceComponent piece={piece} />}
      {isMove && (
        <div className="absolute w-full h-full flex items-center justify-center pointer-events-none">
          <div className="w-1/3 h-1/3 rounded-full bg-chess-move-indicator opacity-60"></div>
        </div>
      )}
      {isCapture && (
        <div className="absolute top-0 left-0 w-full h-full border-4 border-chess-capture-indicator rounded-sm pointer-events-none"></div>
      )}
    </div>
  );
};

export default ChessSquare;
