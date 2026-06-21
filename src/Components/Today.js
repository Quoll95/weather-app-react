import React from 'react';
import './Today.css';

const Today = (props) => {
    return (
        <div className='today_container'>
            <h1>{props.city}, {props.state}</h1>
            <p className='today_label'>Today</p>
            <div id="today_icon"><img id="today_wicon" src={`http://openweathermap.org/img/w/${props.icon}.png`} alt="Weather icon" /></div>
            <p className='today_temp'>{props.temp}</p>
            <p>{props.description}</p>
            <p>{props.humidity}</p>
        </div>
    )
}

export default Today;