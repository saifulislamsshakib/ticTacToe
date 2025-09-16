import React from "react";
import './app.css';
import Game from "./tictakComponent/game";

const App = ()=>{
    return(
        <div className="gamedivv"> 
            <h1>Tic Tac Toe</h1>
             <Game/>
        </div>
    )
}
export default App;