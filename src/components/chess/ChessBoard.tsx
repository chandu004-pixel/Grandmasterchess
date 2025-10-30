"use client";

import type React from 'react';
import type { Piece } from '@/types/chess';
import ChessSquare from './ChessSquare';

interface ChessBoardProps {
  board: (Piece | null)[];
  onSquareClick: (index: number) => void;
  selectedSquare: number | null;
  validMoves: number[];
}

const ChessBoard: React.FC<ChessBoardProps> = ({
  board,
  onSquareClick,
  selectedSquare,
  validMoves,
}) => {
  const isCaptureMove = (index: number) => {
    return validMoves.includes(index) && board[index] !== null;
  };

  return (
    <div className="grid grid-cols-8 grid-rows-8 w-[calc(100vw-2rem)] h-[calc(100vw-2rem)] sm:w-[640px] sm:h-[640px] md:w-[720px] md:h-[720px] lg:w-[800px] lg:h-[800px] border-2 border-chess-dark shadow-2xl">
      {board.map((piece, index) => {
        const row = Math.floor(index / 8);
        const col = index % 8;
        const isLight = (row + col) % 2 !== 0;

        return (
          <ChessSquare
            key={index}
            piece={piece}
            isLight={isLight}
            onClick={() => onSquareClick(index)}
            isSelected={selectedSquare === index}
            isMove={validMoves.includes(index) && !isCaptureMove(index)}
            isCapture={isCaptureMove(index)}
          />
        );
      })}
    </div>
  );
};

export default ChessBoard;
