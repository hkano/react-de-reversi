import { describe, expect, it } from 'vitest'
import { BLACK, WHITE } from '../constants/discColors'
import {
  calculateWinner,
  color,
  countBlack,
  countWhite,
  isBlackMove,
  isGameEnd,
} from './game'

function makeBoard(overrides = {}) {
  const squares = {}
  for (let i = 1; i <= 64; i++) {
    squares[i] = null
  }
  return { ...squares, ...overrides }
}

describe('game model', () => {
  it('determines player color by step parity', () => {
    expect(isBlackMove(0)).toBeNull()
    expect(isBlackMove(1)).toBe(true)
    expect(isBlackMove(2)).toBe(false)
    expect(color(1)).toBe(BLACK)
    expect(color(2)).toBe(WHITE)
  })

  it('counts discs and computes winner', () => {
    const squares = makeBoard({ 28: BLACK, 37: BLACK, 29: WHITE })
    expect(countBlack(squares)).toBe(2)
    expect(countWhite(squares)).toBe(1)
    expect(calculateWinner(squares)).toBe('Winner: BLACK !!')

    const drawBoard = makeBoard({ 28: BLACK, 29: WHITE })
    expect(calculateWinner(drawBoard)).toBe('Draw....')
  })

  it('detects game end on two consecutive skips or full board', () => {
    const sparse = makeBoard({ 1: BLACK, 2: WHITE })
    expect(isGameEnd(sparse, [0, 19, 0])).toBe(false)
    expect(isGameEnd(sparse, [0, 19, 0, 0])).toBe(true)

    const full = {}
    for (let i = 1; i <= 64; i++) {
      full[i] = i % 2 === 0 ? BLACK : WHITE
    }
    expect(isGameEnd(full, [0, 1])).toBe(true)
  })
})
