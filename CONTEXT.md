# Commit-reveal games

The vocabulary of a template for simultaneous-turn games: everyone acts at the
same time, hidden, and the results are applied together. A game built from this
template inherits these words and adds its own; nothing here describes a
particular game, and nothing here is implementation.

Where a word belongs to the FRAMEWORK it is used nowhere else. Where a word is
reserved for GAMES the framework never uses it, so that a game can mean by it
whatever its players would mean.

## Language

### The clock

**Cycle**:
One numbered interval of play: a commit phase, then a reveal phase, and nothing
else. Every player may act at most once in it.
_Avoid_: epoch, round, turn, tick, period, era

**Commit phase**:
The half of a cycle in which a player may hide what they intend to do. There is
no other way into a cycle.
_Avoid_: planning phase, submission window

**Reveal phase**:
The half of a cycle in which a hidden intention is opened and applied. It always
follows the commit phase of the same cycle, which is why an intention committed
in the current cycle can always still be opened.
_Avoid_: resolution phase, settlement window

**Cycle policy**:
How cycles advance: on the clock, only when someone pushes them, or on the clock
with unanimity able to bring the next phase forward.
_Avoid_: epoch mode, turn mode

**Advance**:
Moving the cycle on by a transaction rather than by the clock. It may only ever
do what the rules already permit, so anyone may do it and it is nobody's move.
_Avoid_: skip, force, tick

**Waited-for member**:
Someone the cycle blocks on: unanimity is measured against this count and not
against who is alive. A game decides separately what it costs to stop being one.
_Avoid_: roster, active player, participant

### The player

**Submission**:
One player's pass through one cycle: planning actions, hiding them, committing,
and then opening them or losing what was at stake.
_Avoid_: round, turn, commitment, action set

**Actions**:
What a player submits into a cycle. ORDERED, because two orderings of the same
actions are two different commitments, and each game defines what one is.
_Avoid_: moves, orders, action set

**Chunk**:
As many actions as one TRANSACTION may carry. A submission longer than a chunk
is opened in several reveals, in order. It bounds the transaction and never the
submission: how many actions a submission may contain at all is a game's own
rule, which the framework does not have and does not take a word for.
_Avoid_: batch, page, part, step

**Commitment**:
The hidden form of a submission: the head of a hash chain, each link holding one
chunk and the hash of the next. What the chain holds between committing and
revealing, and until every chunk has arrived.
_Avoid_: hash, sealed move, bid

**Stake**:
Whatever a player loses by never revealing. Every game must have one, and no two
games need agree on what it is.
_Avoid_: bond, deposit, collateral

**Forfeit**:
Ceasing to be a waited-for member, and nothing else. It settles nothing, returns
nothing and burns nothing: a forfeit that paid out would be a costless way to
not reveal.
_Avoid_: quit, withdraw, resign, settle

### Before the first cycle

**Lobby**:
Where it is settled who will be in a game, BEFORE it exists. It is not a
waiting room: what makes somebody a waited-for member is being given whatever
this game puts at stake, and that happens once, while the game is being set up.
So a lobby is the last moment membership can be decided at all, and changing it
afterwards means a different game rather than a different setting.
_Avoid_: menu, room, matchmaking, setup

**Seat**:
One place in a lobby, which becomes one waited-for member. A seat is not a
player count: it has an OCCUPANT, and the question a lobby answers is who is in
each one rather than how many there are.
_Avoid_: slot, player slot, spot

**Occupant**:
Who is in a seat. It is the axis along which lobbies differ - a person at this
browser, a person at the same keyboard, something the machine plays - and
nothing else about a seat changes when it changes.
_Avoid_: participant, agent, bot, NPC

**Played seat**:
A seat the machine ACTS FOR, because its occupant is the machine. It is not a
kind of player and the word deliberately describes the seat rather than
inventing one: what makes it necessary is the clock, not the game. A cycle waits
for every member, so a member that never acts does not make a quiet game, it
makes a frozen one - which means whoever sets a game up either plays these seats
or does not enrol them. The smallest thing that gives a cycle somebody to wait
for: no intelligence, no difficulty, no interface.
_Avoid_: bot, NPC, AI, opponent, computer player, played player

**Table**:
One game for a fixed set of members, at an address of its own: created by anyone (its CREATOR) with a number of seats, its seats taken by staking at it, and started by the creator once two are seated, which closes its roster. A table is a clone of its game's lobby implementation made by the game's factory, so what the client knows of it is only its address (`?game=<address>`). It has its own CLOCK, chosen by its creator (Manual, or timed at any speed) and carried by its clone, so one implementation and one factory make every kind of table; the persistent world's clock is its deployment's. The persistent world is not a table: it has open entry and no creator. An offline world may BE a table (the offline lobby asks "a table or the world?", a table first): one table on the world's chain, created by its first person and started by the tab once every seat is staked; a game with online tables offers them offline too.
_Avoid_: room, match, instance, lobby (a table is IN its lobby until its creator starts it)

**Hotseat**:
Several people at ONE device, each in a seat of their own and each their own account in the world's wallet, passing the device between them. Real commit-reveal, the same code path as online: one person commits, hands the device over, the next commits, and nobody reveals by hand (the world's local REVEALER, given each turn at its commit, sends every reveal from a key of its own). What it hides is the shared screen, not anything in the browser's storage.
_Avoid_: local multiplayer, pass-and-play, shared account

**Handover**:
The moment the device changes hands in a hotseat, and the screen that covers the game while it does: nothing of the previous person's turn is mounted, the next person presses to begin, and only then is the world's connection switched to their account and the game shown. Whose turn it is comes from the chain, so a reload lands on the handover for the right person.
_Avoid_: turn change (`turn` is the game's word), switch screen

### Who is who

**Identity**:
Who plays, as the game counts players. It may be an account, or a token the
account owns, and everything a player holds is keyed by it.
_Avoid_: player address, user, avatar

**Account**:
The address that OWNS: the stake, the identity, and anything won. It authorises
others to act for it and can always take that back.
_Avoid_: wallet, owner, user

**Signer**:
A key held in one browser that acts FOR an account, so that a cycle costs no
prompts. It owns nothing and can never withdraw anything.
_Avoid_: burner, delegate key, session key

### Reserved for games, never used by the framework

**Round**:
Whatever a game builds out of several cycles, if it builds anything: the rounds
of a duel, a match, a day. The framework has no such concept and takes no
position on it.

**Turn**:
Whatever a game calls one player's contribution, if it wants the word. Games
here are simultaneous, so a turn is not an interval; and in a game whose actions
are directions, turning is also a move. This template's own reference game takes
the word: what the framework calls a submission, its HUD calls a turn.

## This game: infinite chess

infinite-gambit is an onchain infinite-board chess game. Players stake to deploy an army at a hidden spawn point, every army makes one simultaneous move per cycle (commit then reveal), of up to three of its pieces, capturing a king takes its stake and removes its army from the board, and the stake only leaves through an exit square. It also runs online as closed tables with a winner, and offline as a hotseat world where each seat is a human at the same device or a machine-played seat (single player is the latter).

Everything above this heading is the framework's and stays game-neutral. The words below are this game's own. The full rule set is in `work/specs/`, and the decisions behind it are in `docs/adr/`.

**Army**:
One king, the stake it holds, and every piece under it. It makes at most one move per cycle, of up to three of its pieces (see Move). An army is this game's **identity**: one army is one player as the cycle counts players, owned by an account and acted for by its signer. An account may stake several armies, each one its own identity. Its stake is its OWN reserve, funded from the account's reserve at deployment: the army's reserve leaves only through an exit (a capture moves it into the captor's reserve only once the capture is folded, and until then the captor's stake counts the reserves of every army whose king or stone it took), while the account's reserve (stake not yet deployed, refunds) stays redeemable (`docs/adr/0006-stake-erc20-reserve-exit-only.md`). Its identity is its 256-bit id everywhere a player, an event or a view sees it; only the game's storage names it by its **army index** (its place in the registry, plus one, written once when it is created), so that a square record fits one slot (`docs/gas.md`).
_Avoid_: player, faction, team, side

**Move**:
What one army does in one cycle: up to three piece-moves by different pieces of that army, simultaneous; a pass is none. Where the table turns three off (one bit of its `gameOptions`, set meaning off), a move holds at most one piece-move. The piece-moves are judged together, against the board the cycle started with and with the army's own pieces that move this cycle counted as gone, so a piece may move onto or slide through a square its own piece leaves, two pieces may swap, and the order they are listed in changes nothing; two piece-moves to one square, or two by one piece, are refused (`docs/adr/0016-an-army-moves-up-to-three-pieces-a-cycle-simultaneously.md`). An army submits at most one move per cycle, however many pieces it has, and a deployment is the whole move of its cycle.
_Avoid_: turn, action (in game-facing text), order

**Piece-move**:
One chess move by one piece: a square it leaves and a square it lands on, legal by that piece's rule. It is this game's one kind of action in the framework's terms: a submission's actions are its move's piece-moves (their listed order changes the commitment, never the outcome), and the planner counts them for the player ("2 of 3 piece-moves"). In code it is the `Move` type, `{from, to}`, a name kept from when a move was one piece-move (`web/src/lib/chess/commit-reveal.ts`; the storage format built on it is a wire).
_Avoid_: move (for a single piece's step, now that a move holds several), step, ply

**Spawn point**:
A point on a fixed grid where an army may be deployed, and where its king stands: spawn points are 9 apart on both axes on every grid (the online world, the offline world and tables), so two neighbouring armies, side by side or one above the other, have exactly 4 empty squares between them. Only the few free spawn points nearest the origin are open, so the world stays dense as it grows (`docs/adr/0015-a-square-army-with-pawns-that-move-every-way-on-a-9-grid.md`).
_Avoid_: slot, start position, base

**Deployment**:
Placing a new army, committed and revealed like a move so nobody knows which spawn point was chosen until it is on the board. It is the army's whole move for its cycle: no piece-move goes with it. It FAILS, and its stake is refunded to the account's reserve, if another deployment reveals the same spawn point in the same cycle or its footprint is not clear; the refund is written by `settleDeployment` (anyone may call it, and the account's next deployment or withdrawal does). Cancelling one in its commit phase is free. One never revealed has its stake burned. A fresh offline world makes every seat's first deployment itself, the people's included, before the board first shows, each seat on its own spawn point (`web/src/lib/offline-boot.ts`); a later deployment is chosen as usual.
_Avoid_: spawn (as a noun for the act), join, enter

**Footprint**:
The 21 squares of the 5 by 5 square centred on a spawn point, without its four corners: the twenty a deployment's layout puts a piece on (12 pawns around a 3 by 3 core, the king in its centre) and the one empty core square beside the king, so a deployed king always has its free square. Every army has this one layout; there is no facing. It is clear when none of the 21 is occupied at the start of the deployment's cycle and no piece arrives on one during it.
_Avoid_: base, area, zone (a zone is the board read's 16 by 16 index)

**Dead army**:
An army that can never act again, so no cycle waits for it: a deployment that failed, was cancelled or was never revealed, an army whose king was taken, an army whose king exited, or a frozen army. One predicate in the contract (`_isDead`); an advance stops waiting for every dead army first. Dead is not gone: a frozen army still stands on the board with its stake.
_Avoid_: eliminated, gone, inactive

**Exit**:
A square where a king may leave the world with its stake: one of the 2 by 2 block at the centre of each spawn-grid cell, where four armies meet diagonally (for a spacing S, the squares ⌊S/2⌋ and ⌊S/2⌋ + 1 off a spawn point on both axes: at 9, two squares diagonally off each army's corner). It is the only way a stake leaves. Two kings that land alone on two squares of one block both leave. A king that lands on one ALONE has left at the close of that cycle: its army's pieces leave the board with it, and `exit(army)`, which anyone may call afterwards, pays its whole stake in ETH to the army's owner, the stakes of the armies it took included but not a stone's (`docs/adr/0013`). A king that arrives with others follows the collision table. A table has no exits: there, a king on an exit square is only a king on a square.
_Avoid_: withdraw, cash out, escape

**Table seat**:
At a table the seat IS the army: buying a seat creates a new army for the buyer, funded with one stake, on the table's next spawn point (the same 9 grid as the world's, from a counter that only increases, so a seat that leaves leaves a gap and moves nobody). That purchase is the deployment; there is no deployment commit at a table. The armies stand inert and hidden until the creator starts the table. Before the start the owner may leave with the whole stake (`leaveTable`), the one time an army's stake is withdrawn directly.
_Avoid_: player slot, seat account

**Greedy level**:
How a played seat of the offline world plays by default: each cycle it makes up to three piece-moves by different pieces (one where the table turns three off), picked one at a time: the most valuable enemy piece one of its unmoved pieces can reach (a king or a stone above any material, since both carry a stake, then by material), and when it can capture nothing more, a random legal piece-move. Legality, the cap and material are the contract's, run from the Simulation route (`legalMovesAlongside` and `isLegalWholeMove`, the planner's whole-move route, `getMaxPieceMoves`, `materialOf`). A played seat whose army is gone (failed, captured, frozen) deploys its account's NEXT army, buying a stake with its play money when the reserve cannot pay. The other level, `random`, deploys and then passes.
_Avoid_: AI, difficulty, bot

**Material**:
What a table's stakes are split by at its cycle cap: pawn 1, knight 3, bishop 3, rook 5, queen 9, the king nothing, counted for the army each piece is labelled with: a promoted queen counts 9, and a stone nothing. Before the cap, the last king standing takes every stake instead, a stone's included. Each army's share is paid in ETH by `claim(army)`, which anyone may call (`docs/adr/0012-a-table-counts-material-from-the-zones-its-reveals-list.md`).
_Avoid_: score, points, value

**Stone**:
A king taken by a piece whose own army's king fell in the same cycle, taken or leaving through an exit (`docs/adr/0014-a-capture-whose-captor-falls-the-same-cycle-leaves-a-stone.md`). The capturing piece is gone with its army, and the taken king stays on its square as a piece of its own kind, still labelled with the army it was, holding that army's whole stake. It never moves, blocks like any piece, attacks nothing and is not a king (a king may stand next to it). Whoever captures it takes its stake, without promotion. Two armies of one owner taking each other's king in one cycle leave two stones, and gain that owner nothing.
_Avoid_: rock, statue, corpse

**Promotion**:
The piece that takes a king lands as a queen; a king that takes a king stays a king, and a stone taken gives nothing (`docs/adr/0013`). The only promotion there is: pawns are never promoted.
_Avoid_: upgrade

**Capture**:
Taking a piece that stayed put: by being the only piece to arrive on its square, or by being a moving king that survives a crowd of arrivals there (`docs/adr/0003-collision-table-king-survives-a-crowd.md`). A moving king that meets exactly one other piece is captured by it. Capturing a king takes its whole stake, removes every piece of its army from the board from the next cycle, and promotes the capturing piece to a queen (`docs/adr/0013-no-merges-a-captured-army-vanishes-and-its-captor-is-promoted.md`).
_Avoid_: kill, take (in code)

**Collision**:
Two or more pieces arriving on the same square in the same cycle. Who survives depends only on how many arrived and whether a king is among them, never on the order of reveals.
_Avoid_: clash, conflict, bounce

**Freeze**:
What a missed reveal does to an army: none of its pieces moves again and its king cannot exit, but it can still be captured, its pieces then leaving the board and its stake going to the captor. It takes nothing: the whole stake stays on the board as prey. An army is frozen as soon as its reveal window closes unrevealed, before anyone settles it (frozen flag OR an unrevealed commitment from a past cycle: `_isFrozen`, `isFrozen`, status `Frozen` in the registry). A commitment that cannot be revealed (an illegal move, one of whose piece-moves is illegal or which the rules of a move refuse, or a reveal out of gas) is a missed reveal too. In the framework's terms it is a forfeit, and the cycle stops waiting for it.
_Avoid_: ban, lock, penalty

**Attacked square**:
A square a piece of another army may legally move onto this cycle, judged on the board the cycle started with: a piece standing there can be captured, and one arriving there collides. Because every army moves at once this is not chess's attacked square: a pawn steps one square every way and captures on all four of its diagonals, so an enemy pawn's four steps onto empty squares are attacked and its diagonals only where a piece stands to be captured (onto an empty square that pawn may not move this cycle). A frozen army and a stone attack nothing, since neither moves again. The client works it out only by running the contract's `legalMoves` over the enemy's pieces, one piece at a time on the start-of-cycle board (`web/src/lib/chess/attacked.ts`). So the overlay UNDERSTATES what an army of several piece-moves reaches: an enemy rook may slide through a square its own piece leaves in the same move, and the overlay does not mark the squares beyond.
_Avoid_: threatened, controlled, in check

**Demo preset**:
A named starting position for the offline world (`/offline?preset=<id>`, `web/src/lib/offline-presets.ts`): armies deployed on chosen spawn points of the tight grid (spacing 6) and a few setup cycles played through the real contract, so one rule is a single move away when the board first shows. A preset world is its own fresh chain, never persisted, and never touches the player's own offline world. It exists for recording demos; nothing about it is a rule.
_Avoid_: scenario, fixture, cheat

## The work/ contract

Planning lives in `work/` on `main` (this is a final game, not a template, so there is no orphan `work` branch). The reference docs are in `work/protocol/`, copied by dorfl's `setup` and re-synced by `dorfl sync`: never edit them here. Status is the folder an item is in. `work/specs/` holds product intent, `work/tasks/` the build board, `work/notes/{ideas,observations,findings}` captured signals (findings are external ground truth, each with a `source:`), and `work/questions/` what needs a human. `docs/adr/` records what we decided and why.

**promptGuidance**:
The NUDGE namespace in `dorfl.json`. Its one member, `testFirst`, is on here: autonomous builds are told to write the failing test first. It is not a gate; `verify` alone decides pass/fail.

## Conventions

- **dorfl is pinned.** `dorfl` is a root `devDependency` at an exact version and `dorfl.json` sets `"dorflCmd": "node_modules/.bin/dorfl"`, so bare `dorfl` forwards to the pinned copy. To upgrade: bump the version in `package.json`, `pnpm install`, then `dorfl sync`.
- No changeset or changelog entry is required per change.
