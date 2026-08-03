import React, { useState, useEffect } from 'react';
import { Sparkles, Heart } from 'lucide-react';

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
      <div className="flex items-center justify-center gap-2 text-center text-xs md:text-sm font-semibold tracking-widest text-rose-300 uppercase mb-5">
        <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
        <span>Juntos Há Exatamente</span>
        <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-2.5 md:gap-4">
        {timerItems.map((item, idx) => (
          <div
            key={idx}
            className="group relative flex flex-col items-center justify-center p-3.5 md:p-5 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-rose-500/25 backdrop-blur-xl shadow-[0_4px_25px_rgba(225,29,72,0.12)] hover:border-rose-500/60 hover:shadow-[0_8px_35px_rgba(244,63,94,0.3)] transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-rose-500/10 via-pink-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <span className="text-2xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-rose-100 to-rose-400 font-sans tracking-tight drop-shadow-sm">
              {String(item.value).padStart(2, '0')}
            </span>

            <span className="text-[10px] md:text-xs font-bold tracking-widest text-rose-300/80 uppercase mt-1">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
