/*
  Integration Note for AI Opponent (e.g., Python/Flask Backend):
  To add an AI opponent, a backend service running a chess engine (like `python-chess` in a Flask app) would be needed.
  
  1. Frontend (React): After the player moves, the frontend would send the current board state (as a FEN string)
     to a backend endpoint (e.g., POST /api/get_ai_move).
     
     Example Fetch Call:
     const response = await fetch('https://your-backend-url/api/get_ai_move', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ fen: currentFenString }),
     });
     const { bestMove } = await response.json(); // e.g., "e7e5"
     
  2. Backend (Python/Flask): The endpoint would receive the FEN, load it into the `python-chess` library,
     use an engine (like Stockfish) to calculate the best move, and return it.
     
     Example Flask Endpoint:
     from flask import Flask, request, jsonify
     import chess
     import chess.engine
     
     app = Flask(__name__)
     
     @app.route('/api/get_ai_move', methods=['POST'])
     def get_ai_move():
         data = request.json
         board = chess.Board(data['fen'])
         # Make sure to configure the path to your Stockfish engine
         with chess.engine.SimpleEngine.popen_uci('/path/to/stockfish') as engine:
             result = engine.play(board, chess.engine.Limit(time=0.1))
             return jsonify({'bestMove': str(result.move)})
*/

"use client";

import React, { useState, useEffect } from 'react';
import { parseFEN, getValidMoves, generateFEN } from '@/lib/chess-logic';
import type { Piece, PieceColor } from '@/types/chess';
import ChessBoard from './ChessBoard';
import { useToast } from "@/hooks/use-toast";

const INITIAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

const ChessGame: React.FC = () => {
  const [board, setBoard] = useState<(Piece | null)[]>([]);
  const [turn, setTurn] = useState<PieceColor>('w');
  const [selectedSquare, setSelectedSquare] = useState<number | null>(null);
  const [validMoves, setValidMoves] = useState<number[]>([]);
  const [status, setStatus] = useState("White to Move");
  const { toast } = useToast();

  useEffect(() => {
    const { board: initialBoard, turn: initialTurn } = parseFEN(INITIAL_FEN);
    setBoard(initialBoard);
    setTurn(initialTurn);
  }, []);

  const handleSquareClick = (index: number) => {
    const piece = board[index];

    if (selectedSquare !== null) {
      if (validMoves.includes(index)) {
        // Execute move
        const newBoard = [...board];
        newBoard[index] = newBoard[selectedSquare];
        newBoard[selectedSquare] = null;
        setBoard(newBoard);
        
        const newTurn = turn === 'w' ? 'b' : 'w';
        setTurn(newTurn);
        setStatus(newTurn === 'w' ? "White to Move" : "Black to Move");
        
        setSelectedSquare(null);
        setValidMoves([]);
      } else if (piece && piece.color === turn) {
        // Select another piece of the same color
        setSelectedSquare(index);
        setValidMoves(getValidMoves(index, board));
      } else {
        // Deselect
        setSelectedSquare(null);
        setValidMoves([]);
      }
    } else if (piece && piece.color === turn) {
      // Select a piece
      setSelectedSquare(index);
      setValidMoves(getValidMoves(index, board));
    } else if (piece && piece.color !== turn) {
        toast({
            variant: "destructive",
            title: "Invalid Move",
            description: `It's ${turn === 'w' ? 'White' : 'Black'}'s turn.`,
        });
    }
  };

  const resetGame = () => {
    const { board: initialBoard, turn: initialTurn } = parseFEN(INITIAL_FEN);
    setBoard(initialBoard);
    setTurn(initialTurn);
    setSelectedSquare(null);
    setValidMoves([]);
    setStatus("White to Move");
  };

  if (!board.length) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col items-center gap-4">
        <div className="text-center p-4 rounded-lg bg-secondary shadow-md w-full max-w-md">
            <h1 className="text-2xl font-bold text-primary font-headline">Local Chess Titans</h1>
            <p className="text-lg text-muted-foreground mt-1">{status}</p>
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
  );
};

export default ChessGame;
