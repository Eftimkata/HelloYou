import { useEffect, useState } from 'react';

export default function Clock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="font-mono text-xl md:text-2xl text-white/80 tracking-widest backdrop-blur-sm bg-black/10 px-4 py-2 rounded-full border border-white/5 inline-block">
            {time.toLocaleTimeString([], { hour12: false })}
        </div>
    );
}
