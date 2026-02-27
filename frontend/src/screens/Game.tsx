import { useEffect, useRef, useState } from "react";
import { ChessBoard } from "../components/ChessBoard";
import { useSocket } from "../hooks/useSocket";
import { Chess } from "chess.js";


export const INIT_GAME = 'init_game';
export const MOVE = 'move';
export const GAME_OVER = 'game_over';

export const Game = () => {
  const socket = useSocket();
  const [chess, setChess] = useState<Chess>(new Chess());
  const [board, setBoard] = useState(chess.board());
  const [started, setStarted] = useState(false);
  const chessRef = useRef(chess);
  chessRef.current = chess;

  useEffect(() => {
    if(!socket) return;

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      console.log(message);
      switch(message.type){
        case INIT_GAME:
          const newChess = new Chess();
          setChess(newChess);
          setBoard(newChess.board());
          chessRef.current = newChess;
          console.log("Game initialized");
          setStarted(true);
          break;
        case MOVE:
          const move = message.payload;
          const currentChess = chessRef.current;
          const result = currentChess.move(move);
          if (result) {
            setChess(new Chess(currentChess.fen()));
            setBoard(currentChess.board());
          }
          console.log("Move made");
          break;
        case GAME_OVER:
          console.log("Game over");
          break;
      }
    }
  }, [socket]);

  if(!socket) return <div>Loading...</div>;
  return (
    <div className="relative min-h-screen">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #f7f4ed 1px, transparent 1px),
            linear-gradient(to bottom, #f7f4ed 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center gap-8 px-6 py-12 md:flex-row md:gap-16 md:px-12 lg:px-24">
        {/* Left: chess board */}
        <div className="flex shrink-0 justify-center opacity-0 animate-[fadeDown_0.8s_ease-out_0.2s_forwards]">
          <ChessBoard chess={chess} setChess={setChess} setBoard={setBoard} board={board} socket={socket}/>
        </div>

        {/* Right: button */}
        <div className="flex flex-col items-center justify-center gap-6 opacity-0 animate-[fadeDown_0.8s_ease-out_0.4s_forwards] md:items-start">
          {!started && <button
              className="rounded-sm border border-[#b8954f] bg-[#b8954f]/10 px-8 py-4 font-medium text-[#b8954f] transition-all duration-300 hover:bg-[#b8954f] hover:text-[#0c0b0a]"
              style={{ fontFamily: "var(--font-body)" }}
              onClick={() => {
                socket.send(JSON.stringify({
                  type: INIT_GAME
                }));
              }}
            >
              Play
            </button>}
        </div>
      </div>
    </div>
  );
};
