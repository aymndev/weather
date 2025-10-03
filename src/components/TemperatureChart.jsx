import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function TemperatureChart({ data, width = "100%", height = 300 }) {
    // Default data if none provided
    const defaultData = [
        { time: '08:00', temp: 18 },
        { time: '10:00', temp: 20 },
        { time: '12:00', temp: 23 },
        { time: '14:00', temp: 25 },
        { time: '16:00', temp: 22 },
        { time: '18:00', temp: 19 },
    ];

    // Use provided data or default data
    const chartData = data && data.length > 0 ? data : defaultData;

    return (
        <ResponsiveContainer width={width} height={height}>
            <LineChart
                data={chartData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis 
                    dataKey="time" 
                    stroke="#666"
                    fontSize={12}
                />
                <YAxis 
                    unit="°C" 
                    stroke="#666"
                    fontSize={12}
                />
                <Tooltip 
                    contentStyle={{
                        backgroundColor: '#60b2f5',
                        border: 'none',
                        borderRadius: '8px',
                        color: 'white'
                    }}
                    formatter={(value) => [`${value}°C`, 'Temperature']}
                />
                <Legend />
                <Line 
                    type="monotone" 
                    dataKey="temp" 
                    stroke="#60b2f5" 
                    strokeWidth={3}
                    activeDot={{ r: 6, fill: '#ff7300' }}
                    dot={{ fill: '#60b2f5', r: 4 }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
}
export default TemperatureChart;