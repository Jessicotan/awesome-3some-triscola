import { sec } from 'better-auth/plugins'

export type Suit = 'coins' | 'swords' | 'cups' | 'batons'

export interface Card {
	suit: Suit
	strength: number
	points: number
	isBriscola: boolean
}

export function getTrickWinner(firstCard: Card, secondCard: Card): 1 | 2 {
	// A briscola beats a non-briscola.
	if (!firstCard.isBriscola && secondCard.isBriscola) {
		return 2
	}

	// A stronger card of the same suit wins.
	if (firstCard.suit === secondCard.suit && firstCard.strength < secondCard.strength) {
		return 2
	}

	return 1
}

// Add the points of both cards in the trick.
export function getTrickPoints(firstCard: Card, secondCard: Card): number {
	return firstCard.points + secondCard.points
}

export interface TrickResult {
	winner: 1 | 2
	points: number
}

// Return the winner and points for this trick.
export function resolveTrick(firstCard: Card, secondCard: Card): TrickResult {
	return {
		winner: getTrickWinner(firstCard, secondCard),
		points: getTrickPoints(firstCard, secondCard),
	}
}

export type PlayerId = 'A' | 'B'

// Map the winning play to the player who made it.
export function getWinningPlayer(
	firstPlayer: PlayerId,
	secondPlayer: PlayerId,
	winner: TrickResult['winner'],
): PlayerId {
	if (winner === 1) {
		return firstPlayer
	}
	return secondPlayer
}
