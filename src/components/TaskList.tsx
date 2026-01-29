import { useState, useEffect } from 'react';

interface Task {
    id: number;
    text: string;
    completed: boolean;
}

export default function TaskList() {
    const [tasks, setTasks] = useState<Task[]>(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });
    const [newTask, setNewTask] = useState('');

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        // Limit to top 3 logic if desired by "Focus Tasks", but strictly "Top 3" list usually means display 3 priority. 
        // User asked "Top 3 task list where I can add...". I'll stick to a list, maybe cap it or just call it "Top 3".
        // I'll allow more but visibly encourage focus.

        setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
        setNewTask('');
    };

    const toggleTask = (id: number) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white/90">Focus Tasks</h2>

            <form onSubmit={addTask} className="relative group">
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add a main focus..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-purple-400/50 focus:bg-white/10 transition-all placeholder:text-white/30"
                />
                <button
                    type="submit"
                    className="absolute right-2 top-2 p-1.5 bg-purple-500/20 hover:bg-purple-500/40 text-purple-200 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                </button>
            </form>

            <ul className="space-y-2">
                {tasks.map(task => (
                    <li
                        key={task.id}
                        className={`group flex items-center justify-between p-3 rounded-xl border border-transparent hover:border-white/10 hover:bg-white/5 transition-all ${task.completed ? 'opacity-50' : ''}`}
                    >
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => toggleTask(task.id)}
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${task.completed
                                        ? 'border-green-400 bg-green-400/20'
                                        : 'border-white/30 hover:border-purple-400'
                                    }`}
                            >
                                {task.completed && (
                                    <svg className="w-3 h-3 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </button>
                            <span className={`transition-all ${task.completed ? 'line-through text-white/40' : 'text-white/90'}`}>
                                {task.text}
                            </span>
                        </div>

                        <button
                            onClick={() => deleteTask(task.id)}
                            className="text-white/20 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </li>
                ))}
                {tasks.length === 0 && (
                    <li className="text-center text-white/30 italic text-sm py-4">
                        What are your 3 priorities today?
                    </li>
                )}
            </ul>
        </div>
    );
}
