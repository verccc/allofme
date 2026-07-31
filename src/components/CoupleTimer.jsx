import React, { useState, useEffect } from 'react';

export default function CoupleTimer({ startDate }) {
  const [elapsed, setElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!startDate) return;

    const calculateTime = () => {
      const start = new Date(startDate).getTime();
      const now = new Date().getTime();
      let diff = Math.max(0, now - start);

      const secondsTotal = Math.floor(diff / 1000);
      const minutesTotal = Math.floor(secondsTotal / 60);
      const hoursTotal = Math.floor(minutesTotal / 60);
      const daysTotal = Math.floor(hoursTotal / 24);

      const years = Math.floor(daysTotal / 365);
      const remainingDaysAfterYears = daysTotal % 365;
      const months = Math.floor(remainingDaysAfterYears / 30);
      const days = remainingDaysAfterYears % 30;

      const hours = hoursTotal % 24;
      const minutes = minutesTotal % 60;
      const seconds = secondsTotal % 60;

      setElapsed({ years, months, days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  const timerItems = [
    { label: 'Anos', value: elapsed.years },
    { label: 'Meses', value: elapsed.months },
    { label: 'Dias', value: elapsed.days },
    { label: 'Horas', value: elapsed.hours },
    { label: 'Minutos', value: elapsed.minutes },
    { label: 'Segundos', value: elapsed.seconds }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto my-8 px-4">
      <h3 className="text-center text-sm md:text-base font-medium tracking-widest text-rose-300 uppercase mb-4">
        ✨ Juntos Há Exatamente ✨
      </h3>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
        {timerItems.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center p-3 md:p-4 rounded-2xl bg-slate-900/80 border border-rose-500/20 backdrop-blur-md shadow-[0_0_20px_rgba(225,29,72,0.15)] transform hover:scale-105 transition-all duration-300"
          >
            <span className="text-2xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-300 to-rose-500 font-sans">
              {String(item.value).padStart(2, '0')}
            </span>
            <span className="text-[10px] md:text-xs font-semibold tracking-wider text-rose-200/70 uppercase mt-1">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
