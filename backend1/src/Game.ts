import { Chess } from "chess.js";
import { WebSocket } from "ws";
import { GAME_OVER, INIT_GAME, MOVE } from "./messages";

export class Game{
    public player1: WebSocket;
    public player2: WebSocket;
    public board: Chess
    private startTime: Date;

    constructor(player1: WebSocket, player2: WebSocket){
        this.player1 = player1;
        this.player2 = player2;
        this.startTime = new Date();
        this.board = new Chess();
        this.player1.send(JSON.stringify({
            type: INIT_GAME,
            payload: {
                color: "white"
            }
        }));
        this.player2.send(JSON.stringify({
            type: INIT_GAME,
            payload: {
                color: "black"
            }
        }));
    }

    makeMove(socket: WebSocket, move: {
        from: string;
        to: string;
    }){
        //Validate move
        // Is it the users turn?
        console.log("Number of moves", this.board.history().length);
        if(this.board.history().length % 2 === 0 && socket !== this.player1){
            return;
        }
        if(this.board.history().length % 2 === 1 && socket !== this.player2){
            return;
        }
        // Is the move valid?
        try{
            this.board.move(move);
            console.log("Move made", move);
        } catch(e){
            // Invalid move
            console.log(e);
            return;
        }
        console.log("Number of moves after move", this.board.history().length);

        // Check if the game is over
        if(this.board.isGameOver()){
            this.player1.emit(JSON.stringify({
                type: GAME_OVER,
                payload:{
                    winner: this.board.turn() === 'w' ? 'Black' : 'White'
                }
            }));

            this.player2.emit(JSON.stringify({
                type: GAME_OVER,
                payload:{
                    winner: this.board.turn() === 'w' ? 'Black' : 'White'
                }
            }));
            return;
        }
        // Send the updated board to both players

        if(this.board.history().length % 2 === 0){
            this.player1.send(JSON.stringify({
                type: MOVE,
                payload: move
            }));
        } else{
            this.player2.send(JSON.stringify({
                type: MOVE,
                payload: move
            }));
        }
    }
}