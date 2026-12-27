import React, { Component } from 'react'

import TitleBar from '../components/TitleBar'
import Board from '../components/Board'
import Menu from '../components/Menu'
import Info from '../components/Info'

class ReactDeReversi extends Component {
  constructor(props) {
    super(props)
    this.movesListRef = React.createRef()
  }

  render() {
    const { squares, guide, actions } = this.props
    const currentSquares = squares.histories[squares.histories.length - 1]
    const step = squares.numbers.length
    return (
      <div className="ReactDeReversi">
        <div className="title">
          <TitleBar />
        </div>
        <div className="game">
          <div className="game-board">
            <Board
              squares={currentSquares}
              step={step}
              displayGuide={guide.displayGuide}
              onClick={(number) => actions.onSquareClick(number)}
            />
            <div className="game-menu">
              <Menu
                displayGuide={guide.displayGuide}
                onClick={() => actions.onGuideClick()}
              />
            </div>
          </div>
          <div className="game-info">
            <Info
              squares={currentSquares}
              numbers={squares.numbers}
              movesListRef={this.movesListRef}
              onClick={(step) => actions.onMoveClick(step)}
            />
          </div>
        </div>
      </div>
    )
  }

  componentDidUpdate() {
    const listEl = this.movesListRef.current
    if (listEl) {
      listEl.scrollTop = listEl.scrollHeight
    }
  }
}

export default ReactDeReversi
