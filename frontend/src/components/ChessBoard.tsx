import { Chess, type Color, type PieceSymbol, type Square } from "chess.js";
import { useState } from "react";
import { MOVE } from "../screens/Game";

type BoardSquare = { square: Square; type: PieceSymbol; color: Color } | null;

const PIECE_IMAGES: Record<Color, Record<x, string>> = {
  w: {
    k: "https://upload.wikimedia.org/wikipedia/commons/4/42/Chess_klt45.svg",
    q: "https://upload.wikimedia.org/wikipedia/commons/1/15/Chess_qlt45.svg",
    r: "https://upload.wikimedia.org/wikipedia/commons/7/72/Chess_rlt45.svg",
    b: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Chess_blt45.svg",
    n: "https://upload.wikimedia.org/wikipedia/commons/7/70/Chess_nlt45.svg",
    p: "https://upload.wikimedia.org/wikipedia/commons/4/45/Chess_plt45.svg",
  },
  b: {
    k: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Chess_kdt45.svg",
    q: "https://upload.wikimedia.org/wikipedia/commons/4/47/Chess_qdt45.svg",
    r: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Chess_rdt45.svg",
    b: "https://upload.wikimedia.org/wikipedia/commons/9/98/Chess_bdt45.svg",
    n: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Chess_ndt45.svg",
    p: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Chess_pdt45.svg",
  },
};

export const ChessBoard = ({ board, socket, chess, setBoard, setChess }: { board: BoardSquare[][], socket: WebSocket, 
  chess: Chess, setBoard: (board: BoardSquare[][]) => void, setChess: (chess: Chess) => void }) => {

  const [from, setFrom] = useState<Square | null>(null);

  const getSquareName = (row: number, col: number): Square =>
    `${String.fromCharCode(97 + col)}${8 - row}` as Square;

  const handleClick = (squareName: Square) => {
    if (!from) {
      setFrom(squareName);
    } else {
      console.log("Sending move", from, squareName);
      socket.send(
        JSON.stringify({
          type: MOVE,
          move: {
            from,
            to: squareName,
          },
        })
      );
      chess.move({ from, to: squareName });
      setChess(chess);
      setBoard(chess.board());
      setFrom(null);
    }
  };

  const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

  return (
    <div className="rounded-lg border-2 border-[#b8954f]/40 bg-[#0c0b0a] p-2 shadow-xl">
      <div className="flex">
        {/* Rank labels (1-8) on the left */}
        <div className="flex flex-col justify-around pr-1.5 text-sm font-medium text-[#b8954f]/80 sm:text-base">
          {ranks.map((r) => (
            <div
              key={r}
              className="flex aspect-square min-w-7 items-center justify-center"
            >
              {r}
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          {/* Board grid */}
          <div className="inline-grid grid-cols-8 gap-0">
            {board.flat().map((square, i) => {
              const row = Math.floor(i / 8);
              const col = i % 8;
              const isLightSquare = (row + col) % 2 === 0;
              return (
                <div
                  key={i}
                  onClick={() => handleClick(getSquareName(row, col))}
                  className={`flex aspect-square min-w-12 cursor-pointer items-center justify-center sm:min-w-16 md:min-w-20 lg:min-w-24 ${
                    isLightSquare ? "bg-[#f7f4ed]" : "bg-[#2d2a26]"
                  } ${from === getSquareName(row, col) ? "ring-2 ring-inset ring-[#b8954f]" : ""}`}
                >
                  {square && (
                    <img
                      src={PIECE_IMAGES[square.color][square.type]}
                      alt={`${square.color === "w" ? "White" : "Black"} ${square.type}`}
                      draggable={false}
                      className="pointer-events-none h-[80%] w-[80%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.4)]"
                    />
                  )}
                </div>
              );
            })}
          </div>
          {/* File labels (a-h) at the bottom */}
          <div className="grid grid-cols-8 gap-0">
            {files.map((f) => (
              <div
                key={f}
                className="flex min-w-12 items-center justify-center py-1 text-sm font-medium text-[#b8954f]/80 sm:min-w-16 sm:text-base md:min-w-20 lg:min-w-24"
              >
                {f}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
