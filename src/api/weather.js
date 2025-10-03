

const BASE_URL="https://api.openweathermap.org/data/2.5/weather"
const FORECAST_URL="https://api.openweathermap.org/data/2.5/forecast"
const API_KEY="process.env.REACT_APP_WEATHER_API_KEY"


export const getWeather=async(city)=>{
    try{
        const url=`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`;
        const res = await fetch(url);
        const data = await res.json();
        return data;

    }catch(error){
        console.error('Error fetching weather data:', error);
        return error;
    }

}

export const getForecast=async(city)=>{
    try{
        const url=`${FORECAST_URL}?q=${city}&appid=${API_KEY}&units=metric`;
        const res = await fetch(url);
        const data = await res.json();
        return data;
    }catch(error){
        console.error('Error fetching forecast data:', error);
        return error;
    }
}