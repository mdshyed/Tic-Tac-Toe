import React, { useState } from 'react'
import Card from '../cards/cards'
import './grid.css'
import isWinner from '../Helper/isWinner';

function Grid({numberOfCards}) {
    const [board, setBoard] = useState(Array(numberOfCards).fill(null))
    const [turn, setTurn] = useState(true);
    const [winner, setWinner] = useState(null);
    function play(index){
        if(turn == true){
            board[index] = "O"
        } else{
            board[index] = "X"
        }
        let win = isWinner(board, (turn) ? "O": "X")
        if(win){
            setWinner(win)
        }
        setBoard([...board])
        setTurn(!turn)
        isWinner(null)

    }
    function reset(){
        setBoard(Array(numberOfCards).fill(null))
        setTurn(turn)
        setWinner(null)

    }
  return (
    <div className='container'>
      
       {winner && (
        <>
        <h1 className='turn-highlight'>Winner is : {winner}</h1>
        <button className='reset' onClick={reset}>Reset Button</button>
        </>
       )}

       <h1 className='turn-highlight'>Current turn : {(turn) ? "O" : "X"}</h1>
       <div className='grid'>
       {board.map((element, idx) =>
        <Card
        gameEnd={winner ? turn : false}
        key={idx}
        player={element}
        onPlay={play}
        index={idx}

        />)}
       </div>
    </div>
  )
}

export default Grid
