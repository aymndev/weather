import React, { useState, useEffect } from 'react';
import './home.css';
import TemperatureChart from '../components/TemperatureChart.jsx';

function Hourly() {
    const [hourlyData, setHourlyData] = useState([]);
    const [loading, setLoading] = useState(true);

    // Mock hourly data - in a real app, this would come from an API
    useEffect(() => {
        // Simulate API call
        setTimeout(() => {
            const mockHourlyData = [
                { time: '12:00', temp: 22, icon: '01d', description: 'Sunny', humidity: 45, windSpeed: 8 },
                { time: '13:00', temp: 24, icon: '01d', description: 'Sunny', humidity: 42, windSpeed: 9 },
                { time: '14:00', temp: 26, icon: '02d', description: 'Partly Cloudy', humidity: 40, windSpeed: 10 },
                { time: '15:00', temp: 27, icon: '02d', description: 'Partly Cloudy', humidity: 38, windSpeed: 12 },
                { time: '16:00', temp: 25, icon: '03d', description: 'Cloudy', humidity: 50, windSpeed: 11 },
                { time: '17:00', temp: 23, icon: '04d', description: 'Overcast', humidity: 55, windSpeed: 9 },
                { time: '18:00', temp: 21, icon: '09d', description: 'Light Rain', humidity: 70, windSpeed: 7 },
                { time: '19:00', temp: 19, icon: '10d', description: 'Rain', humidity: 75, windSpeed: 6 },
                { time: '20:00', temp: 18, icon: '10d', description: 'Rain', humidity: 80, windSpeed: 5 },
                { time: '21:00', temp: 17, icon: '02n', description: 'Partly Cloudy', humidity: 65, windSpeed: 4 },
                { time: '22:00', temp: 16, icon: '01n', description: 'Clear', humidity: 60, windSpeed: 3 },
                { time: '23:00', temp: 15, icon: '01n', description: 'Clear', humidity: 58, windSpeed: 2 }
            ];
            setHourlyData(mockHourlyData);
            setLoading(false);
        }, 1000);
    }, []);

    if (loading) {
        return (
            <div className="Home">
                <div style={{ textAlign: 'center', padding: '3rem', color: '#60b2f5' }}>
                    <h2>Loading hourly forecast...</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="Home">
            <div style={{ textAlign: 'center', marginBottom: '2rem', color: '#333' }}>
                <h1 style={{ marginBottom: '0.5rem', color: '#60b2f5' }}>24-Hour Forecast</h1>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>Detailed hourly weather conditions</p>
            </div>
            
            {/* Temperature Chart */}
            <div style={{ marginBottom: '2rem', background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 4px 15px rgba(96, 178, 245, 0.1)' }}>
                <h3 style={{ color: '#60b2f5', marginBottom: '1rem', textAlign: 'center' }}>24-Hour Temperature Trend</h3>
                <TemperatureChart data={hourlyData} />
            </div>
            
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                gap: '1rem', 
                padding: '1rem',
                maxHeight: '70vh',
                overflowY: 'auto'
            }}>
                {hourlyData.map((hour, index) => (
                    <div key={index} style={{
                        background: 'linear-gradient(135deg, #60b2f5bc 0%, #56b1fcbc 100%)',
                        borderRadius: '12px',
                        padding: '1.5rem',
                        textAlign: 'center',
                        color: 'white',
                        boxShadow: '0 4px 15px rgba(96, 178, 245, 0.3)',
                        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                    }}>
                        <div style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                            {hour.time}
                        </div>
                        <div style={{ margin: '0.5rem 0' }}>
                            <img 
                                src={`https://openweathermap.org/img/wn/${hour.icon}@2x.png`} 
                                alt={hour.description}
                                style={{ width: '50px', height: '50px' }}
                            />
                        </div>
                        <div style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '0.5rem 0' }}>
                            {hour.temp}°C
                        </div>
                        <div style={{ fontSize: '0.9rem', marginBottom: '1rem', opacity: 0.9 }}>
                            {hour.description}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.8 }}>
                                <span style={{ fontWeight: 500 }}>Humidity:</span>
                                <span style={{ fontWeight: 'bold' }}>{hour.humidity}%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', opacity: 0.8 }}>
                                <span style={{ fontWeight: 500 }}>Wind:</span>
                                <span style={{ fontWeight: 'bold' }}>{hour.windSpeed} km/h</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Hourly;
