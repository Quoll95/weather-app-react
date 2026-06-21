import React from 'react';
import './TodayWidget.css';

const TodayWidget = (props) => {
    return (
        props.mode === '1' ?  
            <div className='today_widget'>
                <p>Morning: {props.morn}˚</p>
                <p>Day: {props.day}˚</p>
                <p>Evening: {props.eve}˚</p>
                <p>Night: {props.night}˚</p>
                <p>Sunrise: {props.sunrise}</p>
                <p>Sunset: {props.sunset}</p>
            </div> : 
            <div className='today_widget'>
                <p>Feels like: {props.feels_like}˚</p>
                <p>Probability of precipitation: {Math.floor(Number.parseFloat(props.pop)*100)}%</p>
                <p>Wind: {props.wind} m/s</p>
                <p>Sunrise: {props.sunrise}</p>
                <p>Sunset: {props.sunset}</p>
            </div>
        
    );
}

export default TodayWidget;