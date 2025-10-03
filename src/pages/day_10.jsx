import { useEffect, useMemo, useState } from 'react';
import { getForecast } from "../api/weather.js";

function Day_10() {
    const [cities, setCities] = useState([]);
    const [forecasts, setForecasts] = useState({});

    useEffect(() => {
        try{
            const saved = JSON.parse(localStorage.getItem('tenDaysCities') || '[]');
            if(Array.isArray(saved)) setCities(saved);
        }catch{
            setCities([]);
        }
    }, []);

    useEffect(() => {
        let ignore = false;
        async function load() {
            const entries = await Promise.all(
                (cities || []).map(async (city) => {
                    try{
                        const f = await getForecast(city);
                        if(f && f.cod === "200") return [city, f];
                    }catch{}
                    return [city, null];
                })
            );
            if(!ignore){
                const map = Object.fromEntries(entries);
                setForecasts(map);
            }
        }
        if(cities.length) load();
        return () => { ignore = true; }
    }, [cities]);

    const dailyByCity = useMemo(() => {
        const result = {};
        for(const city of cities){
            const f = forecasts[city];
            if(!f || !f.list) continue;
            const groups = {};
            for(const item of f.list){
                const date = item.dt_txt.split(' ')[0];
                if(!groups[date]) groups[date] = [];
                groups[date].push(item);
            }
            const days = Object.entries(groups).slice(0, 10).map(([date, items]) => {
                let min = Infinity, max = -Infinity;
                let icon = items[0]?.weather?.[0]?.icon;
                for(const it of items){
                    min = Math.min(min, it.main.temp_min);
                    max = Math.max(max, it.main.temp_max);
                }
                return { date, min: Math.round(min), max: Math.round(max), icon };
            });
            result[city] = days;
        }
        return result;
    }, [cities, forecasts]);

    return (
        <div>
            <h1>10 Day Forecast Page</h1>
            {cities.length === 0 ? (
                <p>No saved cities yet. Search a city on Home to add it.</p>
            ) : (
                <div style={{ display: 'grid', gap: '24px' }}>
                    {cities.map((city) => (
                        <div key={city} style={{ background: 'white', borderRadius: '12px', padding: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
                            <h2 style={{ margin: '0 0 12px', color: '#0f172a' }}>{city}</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '12px' }}>
                                {(dailyByCity[city] || []).map((d) => (
                                    <div key={`${city}_${d.date}`} style={{
                                        border: '1px solid #e5e7eb',
                                        borderRadius: '10px',
                                        padding: '10px',
                                        background: 'rgba(255,255,255,0.8)'
                                    }}>
                                        <div style={{ fontWeight: 600, marginBottom: 6 }}>{d.date}</div>
                                        {d.icon && (
                                            <img alt="icon" src={`https://openweathermap.org/img/wn/${d.icon}.png`} style={{ width: 42, height: 42 }} />
                                        )}
                                        <div style={{ marginTop: 6 }}>
                                            <span>Max: {d.max}°C</span><br/>
                                            <span>Min: {d.min}°C</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Day_10;
