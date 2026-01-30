import React from 'react'
import Icon from '../../../tic-tac-toe/src/icons/icon'
import './card.css'
function Card({gameEnd, player, onPlay, index}) {
    let  icons = <Icon/>
    if(player == 'X'){
        icons = <Icon name="cross"/>
    } else if(player == "O"){
        icons = <Icon name="circle"/>
    }
  return (
    <div >
        <div className="card" onClick = {() => onClick=  !gameEnd &&  player == null && onPlay(index)}>
      {icons}
    </div>
    </div>
  )
}

export default Card
