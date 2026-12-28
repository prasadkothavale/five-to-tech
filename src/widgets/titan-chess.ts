// Free-play rules for the Titan board. chess.js does the move rules and notation.
import { Chess, type Move, type Square } from 'chess.js';

export const START = 'rnbqk3/pppppppp/8/8/8/8/PPPPPPPP/RNBQK3 w - - 0 1';

// A copy of the board for one side's turn. Removing that side's king (unless it is the
// piece moving) lets other pieces move freely, without check rules.
function view(game: Chess, color: 'w' | 'b', from?: Square) {
  const copy = new Chess();
  copy.load(`${game.fen().split(' ')[0]} ${color} - - 0 1`, { skipValidation: true });
  const [king] = copy.findPiece({ type: 'k', color });
  if (king && king !== from) copy.remove(king);
  return copy;
}

export const userMoves = (game: Chess, from: Square): Move[] =>
  view(game, 'w', from).moves({ square: from, verbose: true });

// Titan marches a pawn when it can, otherwise makes any move that keeps your king.
export function titanMove(game: Chess, random = Math.random): Move | undefined {
  const pawns = view(game, 'b')
    .moves({ verbose: true })
    .filter((move) => move.piece === 'p' && !move.captured);
  const others = view(game, 'b', game.findPiece({ type: 'k', color: 'b' })[0])
    .moves({ verbose: true })
    .filter((move) => move.captured !== 'k');
  const quiet = others.filter((move) => !move.captured);
  const choices = pawns.length ? pawns : quiet.length ? quiet : others;
  return choices[Math.floor(random() * choices.length)];
}

export function play(game: Chess, move: Move) {
  game.remove(move.from);
  game.put({ type: move.promotion ?? move.piece, color: move.color }, move.to);
}

export const titanPiecesLeft = (game: Chess) =>
  game.board().flat().filter((piece) => piece?.color === 'b').length;

export const hasUserMove = (game: Chess) =>
  game.board().flat().some((piece) => piece?.color === 'w' && userMoves(game, piece.square).length);
