import WeatherCards from "../components/weatherCards.jsx";
import { useState } from 'react';
import "./home.css";

import { getWeather, getForecast } from "../api/weather.js";


import TemperatureChart from "../components/TemperatureChart.jsx";

function Home() {
    const [Input,setInput]=useState('');
    const [weather,setWeather]=useState([]);
    const [forecastByCity, setForecastByCity] = useState({});

    // Prepare chart data from weather cities
    const cityTempData = weather.map((city) => ({
        time: city.name,
        temp: city.main.temp
    }));

    const handleSearch=async()=>{
        if (!Input) return;

        const data = await getWeather(Input);
    
        if(data?.cod && data.cod !== 200){
          alert("City not found!");
          return;
        }
    
        setWeather([data]);
        // fetch forecast for small card graph
        const forecast = await getForecast(Input);
        if(forecast?.cod === "200"){
            setForecastByCity({ [data.name]: forecast });
        }
        // persist city to 10-days list
        try{
            const key = 'tenDaysCities';
            const current = JSON.parse(localStorage.getItem(key) || '[]');
            const cityName = data.name;
            const updated = Array.isArray(current) ? Array.from(new Set([cityName, ...current])) : [cityName];
            localStorage.setItem(key, JSON.stringify(updated));
        }catch(e){
            console.warn('Unable to save city list', e);
        }
        setInput('');
    }

return (
    <div className="Home ">
        <div className="searching">
            <input 
            className="input"
            type='text'
            placeholder="Enter the city..."
            value={Input}
            onChange={e=>setInput(e.target.value)}
            
            
            />
            <button className="btn-search" onClick={handleSearch}>Search</button>
            

        </div>

        <div className="home-content">
            <div className={`display-center`}>
                <div className="temperature-chart" style={{ marginBottom: '1.5rem', background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 4px 15px rgba(96, 178, 245, 0.1)' }}>
                    <h3 style={{ color: '#60b2f5', marginBottom: '1rem', textAlign: 'center' }}>City Temperatures Comparison</h3>
                    <TemperatureChart data={cityTempData} height={300} />
                </div>
            </div>
            <div className="cards-below">
                <div className="weather_grid">
                    {weather.map(((item, index) =>
                        <WeatherCards 
                            weather={item} 
                            key={`${item.id}_${index}`}
                            forecast={forecastByCity[item.name]}
                            onDelete={() => setWeather(prev => prev.filter((_, i) => i !== index))}
                        />
                    ))}
                </div>
            </div>
        </div>

    </div>

);
}

export default Home;