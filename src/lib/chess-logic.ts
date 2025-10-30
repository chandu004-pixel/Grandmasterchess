import type { Piece, PieceType, PieceColor, CastlingRights } from '@/types/chess';

const pieceFromChar = (char: string): Piece | null => {
  const color: PieceColor = char === char.toUpperCase() ? 'w' : 'b';
  const type = char.toLowerCase() as PieceType;
  if (['p', 'r', 'n', 'b', 'q', 'k'].includes(type)) {
    return { type, color };
  }
  return null;
};

export const parseFEN = (fen: string): { board: (Piece | null)[]; turn: PieceColor; castling: CastlingRights; enPassant: number | null } => {
    const [fenBoard, fenTurn, fenCastling, fenEnPassant] = fen.split(' ');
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
    
    const castling: CastlingRights = {
        w: { k: fenCastling.includes('K'), q: fenCastling.includes('Q') },
        b: { k: fenCastling.includes('k'), q: fenCastling.includes('q') },
    };

    let enPassant: number | null = null;
    if (fenEnPassant !== '-') {
        const file = fenEnPassant.charCodeAt(0) - 'a'.charCodeAt(0);
        const rank = 8 - parseInt(fenEnPassant[1], 10);
        enPassant = rank * 8 + file;
    }

    return { board, turn: fenTurn as PieceColor, castling, enPassant };
};

export const generateFEN = (board: (Piece | null)[], turn: PieceColor, castling: CastlingRights, enPassant: number | null): string => {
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

    fen += ` ${turn}`;

    let castlingStr = '';
    if (castling.w.k) castlingStr += 'K';
    if (castling.w.q) castlingStr += 'Q';
    if (castling.b.k) castlingStr += 'k';
    if (castling.b.q) castlingStr += 'q';
    fen += ` ${castlingStr || '-'}`;

    if (enPassant !== null) {
        const x = enPassant % 8;
        const y = Math.floor(enPassant / 8);
        const file = String.fromCharCode('a'.charCodeAt(0) + x);
        const rank = 8 - y;
        fen += ` ${file}${rank}`;
    } else {
        fen += ' -';
    }

    fen += ' 0 1'; // For simplicity, not tracking halfmove/fullmove clock
    return fen;
};
  

const getCoords = (index: number): [number, number] => [index % 8, Math.floor(index / 8)];
const getIndex = (x: number, y: number): number => y * 8 + x;

export const isSquareAttacked = (index: number, attackerColor: PieceColor, board: (Piece | null)[]): boolean => {
    const [x, y] = getCoords(index);
    const opponentColor = attackerColor === 'w' ? 'b' : 'w';

    // Pawns
    const pawnDir = attackerColor === 'w' ? 1 : -1;
    if (y - pawnDir >= 0 && y - pawnDir < 8) {
        if (x > 0) {
            const p = board[getIndex(x - 1, y - pawnDir)];
            if (p && p.type === 'p' && p.color === attackerColor) return true;
        }
        if (x < 7) {
            const p = board[getIndex(x + 1, y - pawnDir)];
            if (p && p.type === 'p' && p.color === attackerColor) return true;
        }
    }

    // Knights
    const knightMoves = [[1, 2], [1, -2], [-1, 2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]];
    for (const [dx, dy] of knightMoves) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {
            const p = board[getIndex(nx, ny)];
            if (p && p.type === 'n' && p.color === attackerColor) return true;
        }
    }

    // Rooks, Queens (horizontal/vertical)
    const rookDirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    for (const [dx, dy] of rookDirs) {
        let cx = x + dx;
        let cy = y + dy;
        while (cx >= 0 && cx < 8 && cy >= 0 && cy < 8) {
            const p = board[getIndex(cx, cy)];
            if (p) {
                if (p.color === attackerColor && (p.type === 'r' || p.type === 'q')) return true;
                break;
            }
            cx += dx;
            cy += dy;
        }
    }
    
    // Bishops, Queens (diagonal)
    const bishopDirs = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (const [dx, dy] of bishopDirs) {
        let cx = x + dx;
        let cy = y + dy;
        while (cx >= 0 && cx < 8 && cy >= 0 && cy < 8) {
            const p = board[getIndex(cx, cy)];
            if (p) {
                if (p.color === attackerColor && (p.type === 'b' || p.type === 'q')) return true;
                break;
            }
            cx += dx;
            cy += dy;
        }
    }

    // Kings
    for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const kx = x + dx;
            const ky = y + dy;
            if (kx >= 0 && kx < 8 && ky >= 0 && ky < 8) {
                const p = board[getIndex(kx, ky)];
                if (p && p.type === 'k' && p.color === attackerColor) return true;
            }
        }
    }
    
    return false;
}

const findKing = (board: (Piece | null)[], color: PieceColor): number | null => {
    for (let i = 0; i < 64; i++) {
        const piece = board[i];
        if (piece && piece.type === 'k' && piece.color === color) {
            return i;
        }
    }
    return null;
}

export const isInCheck = (board: (Piece | null)[], color: PieceColor): boolean => {
    const kingIndex = findKing(board, color);
    if (kingIndex === null) return false; // Should not happen in a real game
    return isSquareAttacked(kingIndex, color === 'w' ? 'b' : 'w', board);
}

export const getValidMoves = (fromIndex: number, board: (Piece | null)[], turn: PieceColor, castling: CastlingRights, enPassant: number | null): number[] => {
  const piece = board[fromIndex];
  if (!piece || piece.color !== turn) return [];

  const moves: number[] = [];
  const [fromX, fromY] = getCoords(fromIndex);
  const opponentColor = turn === 'w' ? 'b' : 'w';

  const addMove = (toIndex: number, isCastling = false) => {
    const newBoard = [...board];
    newBoard[toIndex] = newBoard[fromIndex];
    newBoard[fromIndex] = null;

    if (piece.type === 'p' && toIndex === enPassant) {
        const capturedPawnIndex = turn === 'w' ? toIndex + 8 : toIndex - 8;
        newBoard[capturedPawnIndex] = null;
    }

    if (!isInCheck(newBoard, turn)) {
        moves.push(toIndex);
    }
    return !board[toIndex];
  };
  
  const addSlidingMoves = (directions: [number, number][]) => {
    for (const [dx, dy] of directions) {
      let x = fromX + dx;
      let y = fromY + dy;
      while (x >= 0 && x < 8 && y >= 0 && y < 8) {
        const toIndex = getIndex(x, y);
        const targetPiece = board[toIndex];
        if (targetPiece) {
            if (targetPiece.color !== piece.color) {
                addMove(toIndex);
            }
            break;
        }
        addMove(toIndex);
        x += dx;
        y += dy;
      }
    }
  };


  switch (piece.type) {
    case 'p': // Pawn
      const dir = piece.color === 'w' ? -1 : 1;
      const startRow = piece.color === 'w' ? 6 : 1;
      
      const oneStep = getIndex(fromX, fromY + dir);
      if (fromY + dir >= 0 && fromY + dir < 8 && !board[oneStep]) {
        addMove(oneStep);
        if (fromY === startRow) {
          const twoSteps = getIndex(fromX, fromY + 2 * dir);
          if (!board[twoSteps]) {
            addMove(twoSteps);
          }
        }
      }
      
      [fromX - 1, fromX + 1].forEach(x => {
        if(x >= 0 && x < 8){
            const toIndex = getIndex(x, fromY + dir);
            if(fromY + dir >= 0 && fromY + dir < 8) {
                const target = board[toIndex];
                if(target && target.color === opponentColor) {
                    addMove(toIndex);
                } else if (toIndex === enPassant) {
                    addMove(toIndex);
                }
            }
        }
      });
      break;
    
    case 'r': // Rook
        addSlidingMoves([[0, 1], [0, -1], [1, 0], [-1, 0]]);
      break;

    case 'n': // Knight
        const knightMoves = [[1, 2], [1, -2], [-1, 2], [-1, -2], [2, 1], [2, -1], [-2, 1], [-2, -1]];
        knightMoves.forEach(([dx, dy]) => {
            const toX = fromX + dx;
            const toY = fromY + dy;
            if(toX >= 0 && toX < 8 && toY >=0 && toY < 8){
                const toIndex = getIndex(toX, toY);
                const target = board[toIndex];
                if(!target || target.color !== piece.color){
                    addMove(toIndex);
                }
            }
        });
        break;

    case 'b': // Bishop
        addSlidingMoves([[1, 1], [1, -1], [-1, 1], [-1, -1]]);
        break;

    case 'q': // Queen
        addSlidingMoves([[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]);
        break;
      
    case 'k': // King
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue;
              const toX = fromX + dx;
              const toY = fromY + dy;
              if(toX >= 0 && toX < 8 && toY >=0 && toY < 8){
                  const toIndex = getIndex(toX, toY);
                  const target = board[toIndex];
                  if(!target || target.color !== piece.color) {
                    addMove(toIndex);
                  }
              }
            }
        }

        // Castling
        if (!isInCheck(board, turn)) {
            // Kingside
            if (castling[turn].k && !board[fromIndex + 1] && !board[fromIndex + 2]) {
                if (!isSquareAttacked(fromIndex + 1, opponentColor, board) && !isSquareAttacked(fromIndex + 2, opponentColor, board)) {
                    moves.push(fromIndex + 2);
                }
            }
            // Queenside
            if (castling[turn].q && !board[fromIndex - 1] && !board[fromIndex - 2] && !board[fromIndex - 3]) {
                if (!isSquareAttacked(fromIndex - 1, opponentColor, board) && !isSquareAttacked(fromIndex - 2, opponentColor, board)) {
                    moves.push(fromIndex - 2);
                }
            }
        }
        break;
  }

  return moves;
};


export const hasLegalMoves = (board: (Piece | null)[], turn: PieceColor, castling: CastlingRights, enPassant: number | null): boolean => {
    for (let i = 0; i < 64; i++) {
        const piece = board[i];
        if (piece && piece.color === turn) {
            const moves = getValidMoves(i, board, turn, castling, enPassant);
            if (moves.length > 0) {
                return true;
            }
        }
    }
    return false;
}

export const isCheckmate = (board: (Piece | null)[], turn: PieceColor, castling: CastlingRights, enPassant: number | null): boolean => {
    return isInCheck(board, turn) && !hasLegalMoves(board, turn, castling, enPassant);
}

export const isStalemate = (board: (Piece | null)[], turn: PieceColor, castling: CastlingRights, enPassant: number | null): boolean => {
    return !isInCheck(board, turn) && !hasLegalMoves(board, turn, castling, enPassant);
}

export const isPawnPromotion = (toIndex: number, piece: Piece | null): boolean => {
    if (!piece || piece.type !== 'p') return false;
    const y = Math.floor(toIndex / 8);
    return (piece.color === 'w' && y === 0) || (piece.color === 'b' && y === 7);
};
