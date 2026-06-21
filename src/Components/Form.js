import React from 'react';

import './Form.css';

import Geo from './geolocalization.png';

const Form = props => {
    
    return (
        <div className='form_container'>
            <form className='form' onSubmit={(e) => props.onSubmit(e)} >
                <button onClick={props.findLocation} className='geoloc'>
                   <img src={Geo} alt='geolocalization' className='geo-img' />
                </button>
                <input type="text" placeholder='City, State' value={props.cityValue} onChange={(e)=>props.changeCity(e.target.value)} />
                <button type='submit'>SEARCH!</button>
            </form>
        </div>
    );
};

export default Form;