import React from "react";

const Square = (props) => {
    const dynamicClass = `square ${
        props.value === "X" ? "player-x" : props.value === "O" ? "player-o" : ""
    }`;

    return (
        <div 
            className={dynamicClass} 
            onClick={props.onClick}
        >
            {props.value}
        </div>
    );
};

export default Square;