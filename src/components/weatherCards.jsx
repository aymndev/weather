

import { useState } from 'react';
import "./weatherCards.css";

function WeatherCards({ weather, onDelete, forecast }) {

    if (!weather) return null;

    const [showDetails, setShowDetails] = useState(true);

    return (
        <div className="card-weather">
            <div className="weather-post">

                <div className="weather-o">
                    <h2>
                        {weather.name}, {weather.sys.country}
                    </h2>
                    <p className="temp-now">{weather.main.temp}°C</p>
                    <div className="card-actions">
                        <button className="btn btn-toggle" onClick={() => setShowDetails(prev => !prev)}>
                            {showDetails ? 'Hide' : 'Show'} details
                        </button>
                        <button className="btn btn-delete" onClick={onDelete}>Delete</button>
                    </div>
                    {showDetails && (
                        <>
                            <p>Feels like {weather.main.feels_like}°C</p>
                            <div className="weather-icon-description">
                                <img
                                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                                    alt={weather.weather[0].description}
                                />
                                <span className="weather-description-text">{weather.weather[0].description}</span>
                            </div>
                            {forecast && forecast.list && (
                                <div className="mini-graph">
                                    {forecast.list.slice(0, 8).map((pt, idx) => {
                                        const t = Math.max(Math.min(pt.main.temp, 40), -10);
                                        const height = ((t + 10) / 50) * 40 + 4; // normalize
                                        return (
                                            <div key={idx} className="bar" style={{ height: `${height}px` }} title={`${pt.main.temp}°C`}></div>
                                        );
                                    })}
                                </div>
                            )}
                            <div className="weather-details">
                                <p>💧 Humidity: {weather.main.humidity}%</p>
                                <p>💨 Wind: {weather.wind.speed} m/s</p>
                            </div>
                        </>
                    )}

                </div>
            </div>
        </div>

            );
};

export default WeatherCards;