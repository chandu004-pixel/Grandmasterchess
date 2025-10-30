
"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  parseFEN,
  getValidMoves,
  generateFEN,
  isCheckmate,
  isStalemate,
  isPawnPromotion,
} from '@/lib/chess-logic';
import type { Piece, PieceColor, GameStatus, CastlingRights } from '@/types/chess';
import ChessBoard from './ChessBoard';
import Timer from './Timer';
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const INITIAL_TIME = 600; // 10 minutes in seconds

const ChessGame: React.FC = () => {
  const [board, setBoard] = useState<(Piece | null)[]>([]);
  const [turn, setTurn] = useState<PieceColor>('w');
  const [castling, setCastling] = useState<CastlingRights>({ w: { k: true, q: true }, b: { k: true, q: true }});
  const [enPassant, setEnPassant] = useState<number | null>(null);
  const [selectedSquare, setSelectedSquare] = useState<number | null>(null);
  const [validMoves, setValidMoves] = useState<number[]>([]);
  const [status, setStatus] = useState<GameStatus>("White to Move");
  const [time, setTime] = useState({ w: INITIAL_TIME, b: INITIAL_TIME });
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [promotion, setPromotion] = useState<{from: number, to: number} | null>(null);

  const { toast } = useToast();

  const resetGame = () => {
    const { board: initialBoard, turn: initialTurn, castling: initialCastling, enPassant: initialEnPassant } = parseFEN(INITIAL_FEN);
    setBoard(initialBoard);
    setTurn(initialTurn);
    setCastling(initialCastling);
    setEnPassant(initialEnPassant);
    setSelectedSquare(null);
    setValidMoves([]);
    setStatus("White to Move");
    setTime({ w: INITIAL_TIME, b: INITIAL_TIME });
    setPromotion(null);
    if(timerRef.current) clearInterval(timerRef.current);
  };

  const updateStatus = (currentBoard: (Piece|null)[], currentTurn: PieceColor, currentCastling: CastlingRights, currentEnPassant: number | null) => {
    if (isCheckmate(currentBoard, currentTurn, currentCastling, currentEnPassant)) {
      setStatus(currentTurn === 'w' ? "Checkmate! Black Wins!" : "Checkmate! White Wins!");
    } else if (isStalemate(currentBoard, currentTurn, currentCastling, currentEnPassant)) {
      setStatus("Stalemate! It's a Draw!");
    } else {
      setStatus(currentTurn === 'w' ? "White to Move" : "Black to Move");
    }
  }

  useEffect(() => {
    resetGame();
  }, []);

  useEffect(() => {
    if (status.startsWith("Checkmate") || status.startsWith("Stalemate") || status.includes("Wins on Time")) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTime(prevTime => {
        const newTime = { ...prevTime };
        if (newTime[turn] > 0) {
          newTime[turn] -= 1;
        } else {
          setStatus(turn === 'w' ? "Black Wins on Time!" : "White Wins on Time!");
          if(timerRef.current) clearInterval(timerRef.current);
        }
        return newTime;
      });
    }, 1000);

    return () => {
      if(timerRef.current) clearInterval(timerRef.current);
    };
  }, [turn, status]);

  const executeMove = (from: number, to: number) => {
    const newBoard = [...board];
    const piece = newBoard[from];

    // Handle En Passant capture
    if (piece?.type === 'p' && to === enPassant) {
      const capturedPawnIndex = turn === 'w' ? to + 8 : to - 8;
      newBoard[capturedPawnIndex] = null;
    }
    
    // Handle Castling
    if (piece?.type === 'k') {
      const diff = to - from;
      if (Math.abs(diff) === 2) {
        const rookFrom = to > from ? from + 3 : from - 4;
        const rookTo = to > from ? from + 1 : from - 1;
        newBoard[rookTo] = newBoard[rookFrom];
        newBoard[rookFrom] = null;
      }
    }

    newBoard[to] = newBoard[from];
    newBoard[from] = null;

    // Pawn promotion
    if (isPawnPromotion(to, piece)) {
        setPromotion({ from, to });
        return; // Wait for promotion choice
    }
    
    finishMove(newBoard, from, to);
  }

  const finishMove = (currentBoard: (Piece | null)[], from: number, to: number) => {
    const piece = currentBoard[to]; // The piece that moved
    const newTurn = turn === 'w' ? 'b' : 'w';

    // Update castling rights
    const newCastling = JSON.parse(JSON.stringify(castling));
    if (piece?.type === 'k') {
        newCastling[turn].k = false;
        newCastling[turn].q = false;
    }
    if (piece?.type === 'r') {
        if (from === (turn === 'w' ? 63 : 7)) newCastling[turn].k = false;
        if (from === (turn === 'w' ? 56 : 0)) newCastling[turn].q = false;
    }
    // If a rook is captured
    const targetPiece = board[to];
    if (targetPiece?.type === 'r') {
      const opponentColor = turn === 'w' ? 'b' : 'w';
      if (to === (opponentColor === 'w' ? 63 : 7)) newCastling[opponentColor].k = false;
      if (to === (opponentColor === 'w' ? 56 : 0)) newCastling[opponentColor].q = false;
    }


    // Set new en passant square
    let newEnPassant: number | null = null;
    if (piece?.type === 'p' && Math.abs(to - from) === 16) {
        newEnPassant = (from + to) / 2;
    }

    setBoard(currentBoard);
    setTurn(newTurn);
    setCastling(newCastling);
    setEnPassant(newEnPassant);
    setSelectedSquare(null);
    setValidMoves([]);
    setPromotion(null);
    updateStatus(currentBoard, newTurn, newCastling, newEnPassant);
  }

  const handlePromotion = (pieceType: 'q' | 'r' | 'b' | 'n') => {
    if (!promotion) return;
    
    const { from, to } = promotion;
    const newBoard = [...board];
    newBoard[to] = { type: pieceType, color: turn };
    newBoard[from] = null;

    finishMove(newBoard, from, to);
  }


  const handleSquareClick = (index: number) => {
    if (status.startsWith("Checkmate") || status.startsWith("Stalemate") || status.includes("Wins on Time")) return;
    const piece = board[index];

    if (selectedSquare !== null) {
      if (validMoves.includes(index)) {
        executeMove(selectedSquare, index);
      } else if (piece && piece.color === turn) {
        const newValidMoves = getValidMoves(index, board, turn, castling, enPassant);
        setSelectedSquare(index);
        setValidMoves(newValidMoves);
      } else {
        setSelectedSquare(null);
        setValidMoves([]);
      }
    } else if (piece && piece.color === turn) {
      const newValidMoves = getValidMoves(index, board, turn, castling, enPassant);
      setSelectedSquare(index);
      setValidMoves(newValidMoves);
    } else if (piece && piece.color !== turn) {
        toast({
            variant: "destructive",
            title: "Invalid Move",
            description: `It's ${turn === 'w' ? 'White' : 'Black'}'s turn.`,
        });
    }
  };


  if (!board.length) {
    return <div>Loading...</div>;
  }

  return (
    <>
    <div className="flex flex-col items-center gap-4">
      <div className="w-full max-w-md flex justify-between items-center p-4 rounded-lg bg-secondary shadow-md">
        <div className="text-left">
            <h1 className="text-2xl font-bold text-primary font-headline">Grandmaster Chess</h1>
            <p className="text-lg text-muted-foreground mt-1">{status}</p>
        </div>
        <div className="flex gap-4">
            <Timer time={time.w} />
            <Timer time={time.b} />
        </div>
      </div>
      <ChessBoard
        board={board}
        onSquareClick={handleSquareClick}
        selectedSquare={selectedSquare}
        validMoves={validMoves}
      />
       <button onClick={resetGame} className="mt-4 px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg shadow-md hover:bg-primary/90 transition-colors">
        Reset Game
      </button>
    </div>
    <AlertDialog open={!!promotion}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Pawn Promotion</AlertDialogTitle>
            <AlertDialogDescription>
              Choose a piece to promote your pawn to.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-around">
            <AlertDialogAction onClick={() => handlePromotion('q')} className="text-2xl p-4">♕</AlertDialogAction>
            <AlertDialogAction onClick={() => handlePromotion('r')} className="text-2xl p-4">♖</AlertDialogAction>
            <AlertDialogAction onClick={() => handlePromotion('b')} className="text-2xl p-4">♗</AlertDialogAction>
            <AlertDialogAction onClick={() => handlePromotion('n')} className="text-2xl p-4">♘</AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default ChessGame;
