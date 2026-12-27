import { describe, expect, it } from 'vitest'
import { BLACK, WHITE } from '../constants/discColors'
import { canPlace, canPlaceAny, position, turnSquare } from './square'

function initialBoard() {
  const squares = {}
  for (let i = 1; i <= 64; i++) {
    squares[i] = null
  }
  squares[28] = BLACK
  squares[37] = BLACK
  squares[29] = WHITE
  squares[36] = WHITE
  return squares
}

describe('square model', () => {
  it('formats board position labels', () => {
    expect(position(1)).toBe('1, a')
    expect(position(19)).toBe('3, c')
    expect(position(64)).toBe('8, h')
  })

  it('validates legal opening moves for black (step 1)', () => {
    const squares = initialBoard()
    expect(canPlace(squares, 21, 1)).toBe(true) // 3, e
    expect(canPlace(squares, 30, 1)).toBe(true) // 4, f
    expect(canPlace(squares, 35, 1)).toBe(true) // 5, c
    expect(canPlace(squares, 44, 1)).toBe(true) // 6, d
    expect(canPlace(squares, 20, 1)).toBe(false)
    expect(canPlace(squares, 1, 1)).toBe(false)
    expect(canPlace(squares, 28, 1)).toBe(false)
    expect(canPlaceAny(squares, 1)).toBe(true)
  })

  it('flips captured opponent discs without wrapping rows', () => {
    const squares = initialBoard()
    squares[21] = BLACK
    const updated = turnSquare(squares, 21, 1)
    expect(updated[29]).toBe(BLACK)
    expect(updated[28]).toBe(BLACK)
    expect(updated[36]).toBe(WHITE)

    // Ensure row wrap does not flip across edges (e.g. square 16 -> 17)
    const edgeBoard = {}
    for (let i = 1; i <= 64; i++) edgeBoard[i] = null
    edgeBoard[16] = WHITE
    edgeBoard[17] = BLACK
    expect(canPlace(edgeBoard, 15, 1)).toBe(false)
  })
})
