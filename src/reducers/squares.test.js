import { describe, expect, it } from 'vitest'
import { onMoveClick, onSquareClick } from '../actions'
import { BLACK, WHITE } from '../constants/discColors'
import reducer from './index'

describe('squares reducer', () => {
  it('places a disc and flips without mutating previous state', () => {
    const initial = reducer(undefined, { type: '@@INIT' })
    const prevHistories = initial.squares.histories
    const prevNumbers = initial.squares.numbers
    const prevHistoriesLen = prevHistories.length
    const prevNumbersLen = prevNumbers.length

    const next = reducer(initial, onSquareClick(21))

    expect(prevHistories).toHaveLength(prevHistoriesLen)
    expect(prevNumbers).toHaveLength(prevNumbersLen)
    expect(next.squares.numbers).toEqual([0, 21])
    expect(next.squares.histories).toHaveLength(2)
    expect(next.squares.histories[1][21]).toBe(BLACK)
    expect(next.squares.histories[1][29]).toBe(BLACK)
    expect(next.squares.histories[0][21]).toBeNull()
    expect(next.squares.histories[0][29]).toBe(WHITE)
  })

  it('ignores illegal moves and supports jumping back to earlier steps', () => {
    const initial = reducer(undefined, { type: '@@INIT' })
    const illegal = reducer(initial, onSquareClick(1))
    expect(illegal).toBe(initial)

    const afterBlack = reducer(initial, onSquareClick(21))
    // White responds at 20 (3, d) flipping 28? Wait: 28 is BLACK, 36 is WHITE -> flips 28!
    const afterWhite = reducer(afterBlack, onSquareClick(20))
    expect(afterWhite.squares.numbers).toEqual([0, 21, 20])
    expect(afterWhite.squares.histories[2][28]).toBe(WHITE)

    const rewound = reducer(afterWhite, onMoveClick(1))
    expect(rewound.squares.numbers).toEqual([0, 21])
    expect(rewound.squares.histories).toHaveLength(2)
  })
})
