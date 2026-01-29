import { useEffect, useState } from 'react';

const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
];

export default function Quote() {
    const [quote, setQuote] = useState({ text: '', author: '' });

    useEffect(() => {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        setQuote(randomQuote);
    }, []);

    return (
        <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-center">
            <p className="text-white/90 italic font-medium">"{quote.text}"</p>
            <p className="text-white/50 text-sm mt-2 text-right">— {quote.author}</p>
        </div>
    );
}
