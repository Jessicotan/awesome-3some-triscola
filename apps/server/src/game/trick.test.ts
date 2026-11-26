import type { Card } from './trick'
import { expect, test } from 'bun:test'
import { getTrickPoints, getTrickWinner, getWinningPlayer, resolveTrick } from './trick'

test('the stronger briscola wins when both cards are briscola', () => {
	const two: Card = {
		suit: 'cups',
		strength: 1,
		points: 0,
		isBriscola: true,
	}
	const ace: Card = {
		suit: 'cups',
		strength: 10,
		points: 11,
		isBriscola: true,
	}

	expect(getTrickWinner(two, ace)).toBe(2)
})
test('a briscola beats a stronger non-briscola', () => {
	const swordsAce: Card = {
		suit: 'swords',
		strength: 10,
		points: 11,
		isBriscola: false,
	}
	const cupsTwo: Card = {
		suit: 'cups',
		strength: 1,
		points: 0,
		isBriscola: true,
	}

	expect(getTrickWinner(swordsAce, cupsTwo)).toBe(2)
	expect(getTrickWinner(cupsTwo, swordsAce)).toBe(1)
})

test('the first card wins when suits differ and neither card is briscola', () => {
	const coinsTwo: Card = {
		suit: 'coins',
		strength: 1,
		points: 0,
		isBriscola: false,
	}
	const swordsAce: Card = {
		suit: 'swords',
		strength: 10,
		points: 11,
		isBriscola: false,
	}

	expect(getTrickWinner(coinsTwo, swordsAce)).toBe(1)
})
test('the stronger card wins when both non-briscola cards have the same suit', () => {
	const coinsTwo: Card = {
		suit: 'coins',
		strength: 1,
		points: 0,
		isBriscola: false,
	}
	const coinsSeven: Card = {
		suit: 'coins',
		strength: 6,
		points: 0,
		isBriscola: false,
	}

	expect(getTrickWinner(coinsTwo, coinsSeven)).toBe(2)
	expect(getTrickWinner(coinsSeven, coinsTwo)).toBe(1)
})

test('trick points include both cards', () => {
	const swordsAce: Card = {
		suit: 'swords',
		strength: 10,
		points: 11,
		isBriscola: false,
	}
	const cupsThree: Card = {
		suit: 'cups',
		strength: 9,
		points: 10,
		isBriscola: true,
	}

	expect(getTrickPoints(swordsAce, cupsThree)).toBe(21)
	const result = resolveTrick(swordsAce, cupsThree)
	expect(result).toEqual({ winner: 2, points: 21 })

	const scores = { A: 10, B: 15 }
	const winningPlayer = getWinningPlayer('B', 'A', result.winner)

	scores[winningPlayer] += result.points

	expect(scores).toEqual({ A: 31, B: 15 })
})

test('the winner follows the play order', () => {
	expect(getWinningPlayer('B', 'A', 1)).toBe('B')
	expect(getWinningPlayer('B', 'A', 2)).toBe('A')
})
