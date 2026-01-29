import { useEffect, useState } from 'react';

export default function Greeting() {
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const updateGreeting = () => {
            const hour = new Date().getHours();
            if (hour < 12) setGreeting('Good Morning');
            else if (hour < 18) setGreeting('Good Afternoon');
            else setGreeting('Good Evening');
        };

        updateGreeting();
        // Update every minute to catch the switch over (unlikely to be watched but good practice)
        const interval = setInterval(updateGreeting, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col gap-2">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white/90">
                {greeting},
            </h2>
            <h1 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/70">
                User
            </h1>
        </div>
    );
}
