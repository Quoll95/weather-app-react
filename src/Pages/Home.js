import React from 'react';
import Card from '../Components/Card';
import Form from '../Components/Form';
import Today from '../Components/Today';
import './Home.css';


import Sun from '../sun.jpg';
import Sun1 from '../sun1.jpg';
import Cloud from '../cloud.jpg';
import Cloud1 from '../cloud1.jpg';
import Rain from '../rain.jpg';
import Rain1 from '../rain1.jpg';
import Thunder from '../thunder.jpg';
import Snow from '../snow.jpg';


import TodayWidget from '../Components/TodayWidget';


let API_KEY = process.env.REACT_APP_OWM_API_KEY;

let URL = `api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid=${API_KEY}`;

//CAMBIARE URL CON QUELLO CON DATI DI TUTTA LA SETTIMANA
let URL_new = `https://api.openweathermap.org/data/2.5/onecall?lat=32&lon=32&exclude=hourly&appid=${API_KEY}&units=metric`;

function calcCelsius(temp) {
    return Math.floor(temp - 273.15);
}

function invertiData(data){
    const arrayData = data.split('-');
    const dataGiusta = `${arrayData[2]}.${arrayData[1]}.${arrayData[0]}`
    return dataGiusta;
}


class Home extends React.Component {

    constructor() {
        super();
        this.state = {
            location: {
                lat: 0,
                lng: 0,
              },
              city: undefined,
              country: undefined,
              dataWeakly: null,
              dataToday: null,
            haveUserLoaction: false,
            cityToSearch: '',
            searchByInputField: false,
            newDataWeakly: undefined,
            background: Sun1
        };
    }


    componentDidMount = () => {
        navigator.geolocation.getCurrentPosition((position) => {    
            this.setState({
                ...this.state,
                location: {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                },
                haveUserLocation: true,
            });
            this.getWeatherToday().then(this.getWeatherWeakly())
         }, ()=>{ console.log('Premere su Consenti!') })
    }

    findLocation = () => {
        navigator.geolocation.getCurrentPosition((position) => {    
            this.setState({
                ...this.state,
                location: {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                },
                haveUserLocation: true,
                searchByInputField: false,
            });
            this.getWeatherToday().then(this.getWeatherWeakly())
         }, ()=>{ console.log('Premere su Consenti!') })
    }

    getWeatherToday = async() => {
        const api_call = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${this.state.location.lat}&lon=${this.state.location.lng}&appid=${API_KEY}`);
        const response = await api_call.json();
        console.log(response);
        this.setState({
            ...this.state,
            city:  response.name,
            country:  response.sys.country,
            dataToday: response,
            newDataWeakly: undefined,
        })
        console.log(this.state.city);

        let check = response.weather[0].description || '';

        if(check.includes('clouds')) {
            this.setState({
                ...this.state,
                background: Cloud1
            })
        } else if (check.includes('rain')) {
            this.setState({
                ...this.state,
                background: Rain
            })
        } else if (check.includes('snow')) {
            this.setState({
                ...this.state,
                background: Snow
            })
        } else if (check.includes('thunder')) {
            this.setState({
                ...this.state,
                background: Thunder
            })
        } else if (check.includes('clear')) {
            this.setState({
                ...this.state,
                background: Sun1
            })
        }

    }

    getWeatherWeakly = async() => {
        const api_call = await fetch(`https://api.openweathermap.org/data/2.5/onecall?lat=${this.state.location.lat}&lon=${this.state.location.lng}&exclude=hourly,minutely&appid=${API_KEY}&units=metric`);
        const response = await api_call.json();
        console.log(response);

        this.setState({
            ...this.state,
            dataWeakly: response,
        })

    }

    getWeatherByCityId = async(city) => {
        const api_call = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${this.state.cityToSearch.trim()}&appid=${API_KEY}&units=metric`);
        const response = await api_call.json();
        console.log(response);
        this.setState({
            ...this.state,
            dataToday: null,
            dataWeakly: null,
            newDataWeakly: response,
            haveUserLoaction: false,
            searchByInputField: true,
        })
        console.log(this.state.newDataWeakly);
        console.log(this.state.newDataWeakly.list);

        if (response.cod === '200') {

            let check = this.state.newDataWeakly.list[0].weather[0].description;

            if(check.includes('clouds')) {
                this.setState({
                    ...this.state,
                    background: Cloud1
                })
            } else if (check.includes('rain')) {
                this.setState({
                    ...this.state,
                    background: Rain
                })
            } else if (check.includes('snow')) {
                this.setState({
                    ...this.state,
                    background: Snow
                })
            } else if (check.includes('thunder')) {
                this.setState({
                    ...this.state,
                    background: Thunder
                })
            } else if (check.includes('clear')) {
                this.setState({
                    ...this.state,
                    background: Sun1
                })
            }
        }

    }

    searchCity = async(e) => {
        e.preventDefault();
        console.log(this.state.cityToSearch);
        this.setState({
            ...this.state,
            searchByInputField: true,
        })
        await this.getWeatherByCityId(this.state.cityToSearch);
    }

    changeCity = (value) => {
        this.setState({
            ...this.state,
            cityToSearch: value,
        })
        console.log(value);
    }


    render () {
        return (
            <div className='home_container' style={{backgroundImage: `url(${this.state.background})`}}>  
                <div className='opacity'>
                    <Form onSubmit={this.searchCity} changeCity={this.changeCity} cityValue={this.state.cityToSearch} findLocation={this.findLocation} />  
                    { !this.state.searchByInputField ? <div>
                        { this.state.dataToday !== null && this.state.dataToday !== undefined ? 
                            <div className='today_container_all'>
                                <Today 
                                    city={this.state.city}
                                    day={invertiData(new Date(this.state.dataToday.dt * 1000).toGMTString().slice(0,22))}
                                    state={this.state.country}
                                    temp={`${calcCelsius(this.state.dataToday.main.temp)}˚`}
                                    icon={this.state.dataToday.weather[0].icon}
                                    description={this.state.dataToday.weather[0].description}
                                    humidity={`Humidity: ${this.state.dataToday.main.humidity} %`}
                                    min={`${calcCelsius(this.state.dataToday.main.temp_min)}˚`}
                                    max={`${calcCelsius(this.state.dataToday.main.temp_max)}˚`}
                                />

                                {this.state.dataWeakly && <TodayWidget 
                                    mode='1'
                                    day={this.state.dataWeakly.daily[0].temp.day}
                                    eve={this.state.dataWeakly.daily[0].temp.eve}
                                    morn={this.state.dataWeakly.daily[0].temp.morn}
                                    night={this.state.dataWeakly.daily[0].temp.night}
                                    sunrise={new Date(this.state.dataWeakly.current.sunrise * 1000).toLocaleTimeString().slice(0,-3)}
                                    sunset={new Date(this.state.dataWeakly.current.sunset * 1000).toLocaleTimeString().slice(0,-3)}
                                />}
                            </div>
                            : <div className='loading'></div> }

                        { this.state.dataWeakly !== null && this.state.dataWeakly !== undefined &&
                            <div className='cards_container'>
                                { this.state.dataWeakly.daily.map((el, index)=>{ 
                                        if (index===0) return null;
                                        if (index>=6) return null;
                                        return (
                                            <Card 
                                            key={el.dt}
                                            title={(new Date(el.dt*1000).toGMTString().slice(0,16))}
                                            icon={`http://openweathermap.org/img/w/${el.weather[0].icon}.png`}
                                            description={el.weather[0].description}
                                            temp={el.temp.day}
                                            minmax={`${el.temp.min} / ${el.temp.max}`}
                                            rain={el.pop}
                                            clouds={el.clouds}
                                            />
                                            )
                                        }) }
                            </div> }

                    </div> : 
                    <div>
                        { this.state.newDataWeakly !== undefined ?                           
                                <div>
                                    { this.state.newDataWeakly.cod === '200' ? 
                                        <div>
                                            <div className='today_container_all'>
                                                <Today 
                                                    city={this.state.newDataWeakly.city.name}
                                                    day={invertiData(this.state.newDataWeakly.list[0].dt_txt.slice(0,-3))}
                                                    state={this.state.newDataWeakly.city.country}
                                                    temp={`${this.state.newDataWeakly.list[0].main.temp}˚`}
                                                    icon={this.state.newDataWeakly.list[0].weather[0].icon}
                                                    description={this.state.newDataWeakly.list[0].weather[0].description}
                                                    humidity={`Humidity: ${this.state.newDataWeakly.list[0].main.humidity} %`}
                                                    min={`${this.state.newDataWeakly.list[0].main.temp_min}˚`}
                                                    max={`${this.state.newDataWeakly.list[0].main.temp_max}˚`}  
                                                />

                                                {this.state.newDataWeakly && <TodayWidget 
                                                    mode='2'
                                                    feels_like={this.state.newDataWeakly.list[0].main.feels_like}
                                                    pop={this.state.newDataWeakly.list[0].pop}
                                                    wind={this.state.newDataWeakly.list[0].wind.speed}
                                                    sunrise={new Date(this.state.newDataWeakly.city.sunrise * 1000).toLocaleTimeString().slice(0,-3)}
                                                    sunset={new Date(this.state.newDataWeakly.city.sunset * 1000).toLocaleTimeString().slice(0,-3)}
                                                />}
                                            </div>
                                            <div className='cards_container'>
                                    {    
                                        this.state.newDataWeakly.list.map((el, index)=>{


                                            if (el.dt_txt.slice(11,13) === '15') {
                                                console.log('asd');

                                                return (
                                                <Card 
                                                key={el.dt}
                                                title={(new Date(el.dt*1000).toGMTString().slice(0,16))}
                                                icon={`http://openweathermap.org/img/w/${el.weather[0].icon}.png`}
                                                description={el.weather[0].description}
                                                temp={el.main.temp}
                                                minmax={`${el.main.temp_min} / ${el.main.temp_max}`}
                                                rain={el.pop}
                                                clouds={el.clouds.all}
                                                />
                                                )

                                            }
                                        
                                            })
                                    }
                                    </div>
                                        </div> : 
                                        <div className='retry_city'>
                                            <h2>Retry</h2>
                                            <p>City not found, please retry!</p>
                                        </div> }
                                </div> 
                            : <div className='loading'></div> }
                    
                    </div> }
                </div>
            </div>
        )
    }

}

export default Home;
