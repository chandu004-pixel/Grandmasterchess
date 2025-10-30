import React from 'react';

interface PieceProps {
  className?: string;
}

const commonWhite = "fill-chess-white-piece stroke-chess-black-piece/50";
const commonBlack = "fill-chess-black-piece stroke-chess-white-piece/50";

// White Pieces
export const WhiteKing: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonWhite} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M 22.5,11.63 L 22.5,6" fill="none" />
    <path d="M 20,8 L 25,8" fill="none" />
    <path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25" />
    <path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 11.5,30 11.5,30 L 11.5,37" strokeLinecap="butt" />
    <path d="M 20,8 L 25,8" fill="none" />
    <path d="M 32,29.5 C 32,29.5 40.5,25.5 38.03,19.85 C 34.15,14 25,18 22.5,23.5" fill="none" />
    <path d="M 12,29.5 C 12,29.5 4.5,25.5 6.97,19.85 C 10.85,14 20,18 22.5,23.5" fill="none" />
  </g></svg>
);

export const WhiteQueen: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonWhite} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M 8,12 A 20.4,20.4 0 0 1 37,12" fill="none" />
    <path d="M 8,12 L 37,12" />
    <path d="M 11,14 L 34,14" />
    <path d="M 11,14 A 19.5,14 0 0 0 34,14" fill="none" />
    <path d="m 14,14 a 16,16 0 0 1 17,0" fill="none" />
    <path d="M 14,14 L 31,14" />
    <path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 11.5,30 11.5,30 L 11.5,37" strokeLinecap="butt" />
    <circle cx="6.2" cy="11.5" r="2" />
    <circle cx="14.1" cy="9.5" r="2" />
    <circle cx="22.5" cy="8" r="2" />
    <circle cx="30.9" cy="9.5" r="2" />
    <circle cx="38.8" cy="11.5" r="2" />
  </g></svg>
);

export const WhiteRook: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonWhite} strokeWidth="1.5" strokeLinejoin="round">
    <path d="M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z" strokeLinecap="round" />
    <path d="M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z" strokeLinecap="round" />
    <path d="M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14" />
    <path d="M 34,14 L 31,32 L 14,32 L 11,14" />
    <path d="M 11,14 L 34,14" />
    <path d="M 14,32 L 31,32" />
  </g></svg>
);

export const WhiteBishop: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonWhite} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36" />
    <path d="M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 31,26 31.5,21 29,18.5 C 26.5,16 24.5,13 22.5,13 C 20.5,13 18.5,16 16,18.5 C 13.5,21 14,26 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" />
    <path d="M 25,18 L 20,18" stroke="hsl(var(--chess-black-piece))" strokeWidth="1" strokeLinejoin="miter" />
    <path d="M 22.5,17 L 22.5,15" stroke="hsl(var(--chess-black-piece))" strokeWidth="1" strokeLinejoin="miter" />
    <path d="M 22.5,28 C 22.5,28 24.5,24 22.5,20" fill="none" />
  </g></svg>
);

export const WhiteKnight: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonWhite} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,39 13.5,34.5 13,26 C 12.5,17.5 18.5,10.5 22,10" fill="hsl(var(--chess-white-piece))" />
    <path d="M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10" fill="hsl(var(--chess-white-piece))" />
  </g></svg>
);

export const WhitePawn: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonWhite} strokeWidth="1.5" strokeLinecap="round">
    <path d="M 22.5,9 C 22.5,9 24.5,10.5 24.5,12.5 C 24.5,14.5 22.5,16 22.5,16 C 22.5,16 20.5,14.5 20.5,12.5 C 20.5,10.5 22.5,9 22.5,9" />
    <path d="M 22.5,36 C 22.5,36 27,34 27,30 C 27,26 24,25 24,25 C 24,25 24.5,23 22.5,23 C 20.5,23 21,25 21,25 C 21,25 18,26 18,30 C 18,34 22.5,36 22.5,36" />
    <path d="M 22.5,16 C 22.5,16 22.5,23 22.5,23" fill="none" />
  </g></svg>
);


// Black Pieces
export const BlackKing: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonBlack} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M 22.5,11.63 L 22.5,6" fill="none" />
    <path d="M 20,8 L 25,8" fill="none" />
    <path d="M 22.5,25 C 22.5,25 27,17.5 25.5,14.5 C 25.5,14.5 24.5,12 22.5,12 C 20.5,12 19.5,14.5 19.5,14.5 C 18,17.5 22.5,25 22.5,25" />
    <path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 11.5,30 11.5,30 L 11.5,37" strokeLinecap="butt" />
    <path d="M 20,8 L 25,8" fill="none" />
    <path d="M 32,29.5 C 32,29.5 40.5,25.5 38.03,19.85 C 34.15,14 25,18 22.5,23.5" fill="none" />
    <path d="M 12,29.5 C 12,29.5 4.5,25.5 6.97,19.85 C 10.85,14 20,18 22.5,23.5" fill="none" />
  </g></svg>
);

export const BlackQueen: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonBlack} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M 8,12 A 20.4,20.4 0 0 1 37,12" fill="none" />
    <path d="M 8,12 L 37,12" />
    <path d="M 11,14 L 34,14" />
    <path d="M 11,14 A 19.5,14 0 0 0 34,14" fill="none" />
    <path d="m 14,14 a 16,16 0 0 1 17,0" fill="none" />
    <path d="M 14,14 L 31,14" />
    <path d="M 11.5,37 C 17,40.5 27,40.5 32.5,37 L 32.5,30 C 32.5,30 41.5,25.5 38.5,19.5 C 34.5,13 25,16 22.5,23.5 C 20,16 10.5,13 6.5,19.5 C 3.5,25.5 11.5,30 11.5,30 L 11.5,37" strokeLinecap="butt" />
    <circle cx="6.2" cy="11.5" r="2" />
    <circle cx="14.1" cy="9.5" r="2" />
    <circle cx="22.5" cy="8" r="2" />
    <circle cx="30.9" cy="9.5" r="2" />
    <circle cx="38.8" cy="11.5" r="2" />
  </g></svg>
);

export const BlackRook: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonBlack} strokeWidth="1.5" strokeLinejoin="round">
    <path d="M 9,39 L 36,39 L 36,36 L 9,36 L 9,39 z" strokeLinecap="round" />
    <path d="M 12,36 L 12,32 L 33,32 L 33,36 L 12,36 z" strokeLinecap="round" />
    <path d="M 11,14 L 11,9 L 15,9 L 15,11 L 20,11 L 20,9 L 25,9 L 25,11 L 30,11 L 30,9 L 34,9 L 34,14" />
    <path d="M 34,14 L 31,32 L 14,32 L 11,14" />
    <path d="M 11,14 L 34,14" />
    <path d="M 14,32 L 31,32" />
  </g></svg>
);

export const BlackBishop: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonBlack} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M 9,36 C 12.39,35.03 19.11,36.43 22.5,34 C 25.89,36.43 32.61,35.03 36,36 C 36,36 37.65,36.54 39,38 C 38.32,38.97 37.35,38.99 36,38.5 C 32.61,37.53 25.89,38.96 22.5,37.5 C 19.11,38.96 12.39,37.53 9,38.5 C 7.65,38.99 6.68,38.97 6,38 C 7.35,36.54 9,36 9,36" />
    <path d="M 15,32 C 17.5,34.5 27.5,34.5 30,32 C 30.5,30.5 30,30 30,30 C 30,27.5 27.5,26 27.5,26 C 31,26 31.5,21 29,18.5 C 26.5,16 24.5,13 22.5,13 C 20.5,13 18.5,16 16,18.5 C 13.5,21 14,26 17.5,26 C 17.5,26 15,27.5 15,30 C 15,30 14.5,30.5 15,32 z" />
    <path d="M 25,18 L 20,18" stroke="hsl(var(--chess-white-piece))" strokeWidth="1" strokeLinejoin="miter" />
    <path d="M 22.5,17 L 22.5,15" stroke="hsl(var(--chess-white-piece))" strokeWidth="1" strokeLinejoin="miter" />
    <path d="M 22.5,28 C 22.5,28 24.5,24 22.5,20" fill="none" />
  </g></svg>
);

export const BlackKnight: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonBlack} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M 22,10 C 32.5,11 38.5,18 38,39 L 15,39 C 15,39 13.5,34.5 13,26 C 12.5,17.5 18.5,10.5 22,10" fill="hsl(var(--chess-black-piece))" />
    <path d="M 24,18 C 24.38,20.91 18.45,25.37 16,27 C 13,29 13.18,31.34 11,31 C 9.958,30.06 12.41,27.96 11,28 C 10,28 11.19,29.23 10,30 C 9,30 5.997,31 6,26 C 6,24 12,14 12,14 C 12,14 13.89,12.1 14,10.5 C 13.27,9.506 13.5,8.5 13.5,7.5 C 14.5,6.5 16.5,10 16.5,10 L 18.5,10 C 18.5,10 19.28,8.008 21,7 C 22,7 22,10 22,10" fill="hsl(var(--chess-black-piece))" />
  </g></svg>
);

export const BlackPawn: React.FC<PieceProps> = ({ className }) => (
  <svg viewBox="0 0 45 45" className={className}><g className={commonBlack} strokeWidth="1.5" strokeLinecap="round">
    <path d="M 22.5,9 C 22.5,9 24.5,10.5 24.5,12.5 C 24.5,14.5 22.5,16 22.5,16 C 22.5,16 20.5,14.5 20.5,12.5 C 20.5,10.5 22.5,9 22.5,9" />
    <path d="M 22.5,36 C 22.5,36 27,34 27,30 C 27,26 24,25 24,25 C 24,25 24.5,23 22.5,23 C 20.5,23 21,25 21,25 C 21,25 18,26 18,30 C 18,34 22.5,36 22.5,36" />
    <path d="M 22.5,16 C 22.5,16 22.5,23 22.5,23" fill="none" />
  </g></svg>
);
