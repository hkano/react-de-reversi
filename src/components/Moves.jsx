import React from 'react'
import * as gameModel from '../models/game'
import * as squareModel from '../models/square'

const description = (number, index) => {
  if (index === 0) {
    return 'Game start'
  }
  return (
    <>
      {number > 0 ? 'Move: ' : 'Skip: '}
      <span className={gameModel.color(index)}></span>
    </>
  )
}

const moves = (numbers, onClick) => {
  return numbers.map((number, index) => {
    return (
      <li key={index} value={index}>
        <a
          href={`#move-${index}`}
          onClick={(e) => {
            e.preventDefault()
            onClick(index)
          }}
        >
          {description(number, index)}
        </a>
        {number > 0 ? ' (' + squareModel.position(number) + ') ' : ''}
      </li>
    )
  })
}

const Moves = ({ numbers, movesListRef, onClick }) => (
  <div className="moves">
    <ol ref={movesListRef}>{moves(numbers, onClick)}</ol>
  </div>
)

export default Moves
