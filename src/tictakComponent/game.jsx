import React from "react";
import Bord from "./bord";

function calculateWinner(squares) {
    const winLines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]
    for (let i = 0; i < winLines.length; i++) {
        const [a, b, c] = winLines[i]
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a]
        }
    }
    return null
}
class Game extends React.Component {


    state = {
        history: [{ squares: Array(9).fill(null) }],
        stepNumber: 0,
        xIsNext: true
    }
    handleClick = i => {
        const history = this.state.history.slice(0, this.state.stepNumber + 1)
        const current = history[history.length - 1]
        const squares = current.squares.slice()

        if (calculateWinner(squares) || squares[i]) {
            return
        }
        squares[i] = this.state.xIsNext ? 'X' : 'O'
        this.setState({
            history: history.concat([{ squares }]),
            stepNumber: history.length,
            xIsNext: !this.state.xIsNext
        })
    }
    render() {
        const history = this.state.history
        const current = history[this.state.stepNumber]
        const winners = calculateWinner(current.squares)
        console.log(winners)

        let status
        if (winners) {
            status = `Winner: ${winners}`
        } else {
            status = `Next player: ${this.state.xIsNext ? 'X' : 'O'}`
        }

        return (
            <div className="gamediv">
                {/* <h1 className="gameh1">Game Component</h1> */}
                <Bord onClick={this.handleClick} squares={current.squares} />
                 <p>{status}</p>
            </div>

        )
    }
}
export default Game