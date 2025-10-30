import ChessGame from '@/components/chess/ChessGame';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-8 sm:p-12">
      <ChessGame />
    </main>
  );
}
