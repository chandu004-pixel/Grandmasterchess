import type { Piece, PieceType, PieceColor } from '@/types/chess';

const pieceFromChar = (char: string): Piece | null => {
  const color: PieceColor = char === char.toUpperCase() ? 'w' : 'b';
  const type = char.toLowerCase() as PieceType;
  if (['p', 'r', 'n', 'b', 'q', 'k'].includes(type)) {
    return { type, color };
  }
  return null;
};

export const parseFEN = (fen: string): { board: (Piece | null)[]; turn: PieceColor } => {
  const [fenBoard, fenTurn] = fen.split(' ');
  const board: (Piece | null)[] = Array(64).fill(null);
  let i = 0;
  for (const char of fenBoard) {
    if (char === '/') continue;
    if (isNaN(parseInt(char, 10))) {
      board[i] = pieceFromChar(char);
      i++;
    } else {
      i += parseInt(char, 10);
    }
  }
  return { board, turn: fenTurn as PieceColor };
};

export const generateFEN = (board: (Piece | null)[], turn: PieceColor): string => {
    let fen = '';
    for (let y = 0; y < 8; y++) {
      let empty = 0;
      for (let x = 0; x < 8; x++) {
        const piece = board[y * 8 + x];
        if (piece) {
          if (empty > 0) {
            fen += empty;
            empty = 0;
          }
          let char = piece.type;
          if (piece.color === 'w') {
            char = char.toUpperCase();
          }
          fen += char;
        } else {
          empty++;
        }
      }
      if (empty > 0) {
        fen += empty;
      }
      if (y < 7) {
        fen += '/';
      }
    }
    return `${fen} ${turn} KQkq - 0 1`;
  };
  

const getCoords = (index: number): [number, number] => [index % 8, Math.floor(index / 8)];
const getIndex = (x: number, y: number): number => y * 8 + x;

export const getValidMoves = (fromIndex: number, board: (Piece | null)[]): number[] => {
  const piece = board[fromIndex];
  if (!piece) return [];

  const moves: number[] = [];
  const [fromX, fromY] = getCoords(fromIndex);

  const addMove = (toIndex: number) => {
    if (toIndex < 0 || toIndex >= 64) return false;
    const targetPiece = board[toIndex];
    if (targetPiece && targetPiece.color === piece.color) return false;
    moves.push(toIndex);
    return !targetPiece;
  };
  
  const addSlidingMoves = (directions: [number, number][]) => {
    for (const [dx, dy] of directions) {
      let x = fromX + dx;
      let y = fromY + dy;
      while (x >= 0 && x < 8 && y >= 0 && y < 8) {
        const toIndex = getIndex(x, y);
        if (!addMove(toIndex)) break;
        x += dx;
        y += dy;
      }
    }
  };


  switch (piece.type) {
    case 'p': // Pawn
      const dir = piece.color === 'w' ? -1 : 1;
      const startRow = piece.color === 'w' ? 6 : 1;
      
      // 1 step forward
      const oneStep = getIndex(fromX, fromY + dir);
      if (!board[oneStep]) {
        moves.push(oneStep);
        // 2 steps forward
        if (fromY === startRow) {
          const twoSteps = getIndex(fromX, fromY + 2 * dir);
          if (!board[twoSteps]) {
            moves.push(twoSteps);
          }
        }
      }
      
      // Captures
      [fromX - 1, fromX + 1].forEach(x => {
        if(x >= 0 && x < 8){
            const toIndex = getIndex(x, fromY + dir);
            if(board[toIndex] && board[toIndex]?.color !== piece.color){
                moves.push(toIndex);
            }
        }
      });

      break;
    
    case 'r': // Rook
        addSlidingMoves([[0, 1], [0, -1], [1, 0], [-1, 0]]);
      break;
      
    case 'k': // King
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue;
              const toX = fromX + dx;
              const toY = fromY + dy;
              if(toX >= 0 && toX < 8 && toY >=0 && toY < 8){
                  addMove(getIndex(toX, toY));
              }
            }
        }
      break;

    // Minimal implementation for other pieces for visual completeness
    case 'n': // Knight
    const knightMoves = [[1, 2], [1, -2], [-1, 2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]];
    knightMoves.forEach(([dx, dy]) => {
        const toX = fromX + dx;
        const toY = fromY + dy;
        if(toX >= 0 && toX < 8 && toY >=0 && toY < 8){
            addMove(getIndex(toX, toY));
        }
    });
      break;
    case 'b': // Bishop
        addSlidingMoves([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
      break;
    case 'q': // Queen
        addSlidingMoves([[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]);
      break;
  }

  return moves;
};
