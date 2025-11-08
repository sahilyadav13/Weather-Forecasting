import React from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const TemperatureChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const chartData = data.map((item, index) => ({
    time: new Date(item.dt * 1000).getHours() + ':00',
    temp: Math.round(item.main.temp),
    feelsLike: Math.round(item.main.feels_like),
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
        <XAxis dataKey="time" stroke="#ffffff80" />
        <YAxis stroke="#ffffff80" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(0,0,0,0.8)',
            border: 'none',
            borderRadius: '8px',
            color: '#fff',
          }}
        />
        <Area
          type="monotone"
          dataKey="temp"
          stroke="#3b82f6"
          fillOpacity={1}
          fill="url(#tempGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export const PrecipitationChart = ({ data }) => {
  if (!data || data.length === 0) return null;

  const chartData = data.map((item) => ({
    time: new Date(item.dt * 1000).getHours() + ':00',
    precipitation: item.rain?.['3h'] || item.snow?.['3h'] || 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
        <XAxis dataKey="time" stroke="#ffffff80" />
        <YAxis stroke="#ffffff80" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(0,0,0,0.8)',
            border: 'none',
            borderRadius: '8px',
            color: '#fff',
          }}
        />
        <Line type="monotone" dataKey="precipitation" stroke="#60a5fa" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
};

