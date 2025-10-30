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

  const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
  const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  return (
    <div className="relative w-[calc(100vw-4rem)] h-[calc(100vw-4rem)] sm:w-[640px] sm:h-[640px] md:w-[720px] md:h-[720px] lg:w-[800px] lg:h-[800px] p-4 bg-chess-dark rounded-lg shadow-2xl">
      {/* Ranks (numbers) */}
      <div className="absolute -left-6 top-0 bottom-0 flex flex-col justify-around text-muted-foreground font-bold">
        {ranks.map(rank => (
          <span key={rank} className="flex h-[12.5%] items-center">{rank}</span>
        ))}
      </div>
      {/* Files (letters) */}
      <div className="absolute -bottom-6 left-0 right-0 flex justify-around text-muted-foreground font-bold">
        {files.map(file => (
            <span key={file} className="flex w-[12.5%] justify-center">{file}</span>
        ))}
      </div>

      <div className="grid grid-cols-8 grid-rows-8 w-full h-full shadow-inner">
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
    </div>
  );
};

export default ChessBoard;
