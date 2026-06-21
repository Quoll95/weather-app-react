import React from 'react';
import './Card.css';

const Card = (props) => {
    return (
        <div className='card_container'>
            <h3>{props.title}</h3>
            <div id="icon"><img id="wicon" src={props.icon} alt="Weather icon" /></div>
            <p>{props.description}</p>
            <h3 className="card-temp">{props.temp}˚</h3>
            <p>Probability of precipitation: {Math.floor(Number.parseFloat(props.rain)*100) } %</p>
        </div>
    )
}

export default Card;