import Greeting from './components/Greeting';
import Clock from './components/Clock';
import TaskList from './components/TaskList';
import Weather from './components/Weather';
import Quote from './components/Quote';

function App() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 animate-gradient p-4 sm:p-8 font-sans text-white selection:bg-purple-500 selection:text-white">
      <main className="w-full max-w-md md:max-w-2xl lg:max-w-4xl min-h-[80vh] backdrop-blur-3xl bg-white/5 border border-white/10 shadow-2xl rounded-3xl p-6 sm:p-10 flex flex-col gap-8 relative overflow-hidden">

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50"></div>

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <Greeting />
          <Clock />
        </header>

        <TaskList />

        <div className="flex flex-col sm:flex-row gap-6 mt-auto">
          <Weather />
          <Quote />
        </div>

      </main>
    </div>
  )
}

export default App
