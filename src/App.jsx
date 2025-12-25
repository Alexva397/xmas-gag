import { useState, useEffect } from 'react'
import './App.css'
import obiImage from './assets/obi.png'
import kkpImage from './assets/kkp.webp'
import pizzaOvenImage from './assets/diy_brick_pizza_oven_no_bg.svg'

// Snowflake component
function Snowflake({ left, duration, delay, size }) {
  return (
    <div
      className="snowflake absolute text-white opacity-80"
      style={{
        left: `${left}%`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        fontSize: `${size}px`,
        animationName: 'fall',
        animationIterationCount: 'infinite',
        animationTimingFunction: 'linear',
      }}
    >
      ❄
    </div>
  )
}

// Dancing Characters component
function DancingCharacters() {
  return (
    <div className="dancing-characters text-center mb-8 md:mb-12 px-4">
      <div className="flex justify-center items-center gap-2 sm:gap-6 md:gap-10 mb-6 md:mb-8 px-4">
        {/* Dancing Elf Sprite */}
        <div className="sprite-elf scale-[0.35] sm:scale-50 md:scale-75 lg:scale-90"></div>
        
        {/* Dancing Santa Sprite */}
        <div className="sprite-santa scale-[0.35] sm:scale-50 md:scale-75 lg:scale-90"></div>
      </div>
      <div className="text-xl sm:text-2xl md:text-3xl mt-4 text-white font-bold animate-float px-4">
        Merry Christmas ya filthy animal! 🎄
      </div>
      <div className="mt-6 flex justify-center px-4">
        <img src={pizzaOvenImage} alt="Pizza Oven" className="w-64 sm:w-80 md:w-96 lg:w-[28rem] xl:w-[32rem] animate-float" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  )
}

// Gift Link component
function GiftLink({ emoji, title, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="gift-link bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-xl p-4 sm:p-6 
                 hover:bg-white/20 hover:border-white/50 transition-all duration-300 
                 hover:scale-105 hover:shadow-2xl group"
    >
      <div className="text-4xl sm:text-5xl mb-2 sm:mb-3 group-hover:animate-bounce">{emoji}</div>
      <h3 className="text-lg sm:text-xl font-bold text-white">{title}</h3>
    </a>
  )
}

function App() {
  const [snowflakes, setSnowflakes] = useState([])

  // Generate snowflakes on mount
  useEffect(() => {
    const flakes = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 10 + Math.random() * 20,
      delay: Math.random() * 10,
      size: 10 + Math.random() * 20,
    }))
    setSnowflakes(flakes)
  }, [])

  // Example gift links - customize these!
  const giftLinks = [
    {
      emoji: '🍕',
      title: 'Random DIY page 1',
      url: 'https://www.pizzaptah.pizza/blog/wood-fired-oven',
      description: 'A special surprise awaits you here!'
    },
    {
      emoji: '🔥',
      title: 'Random DIY page 2',
      url: 'https://www.instructables.com/Wood-Fired-Clay-Pizza-Oven/',
      description: 'Level up your gaming collection'
    },
    {
      emoji: '🧀',
      title: 'Random DIY page 3',
      url: 'https://www.brickwood.info/t/i-built-a-brick-pizza-oven-and-its-awesome/604',
      description: 'Curated songs just for you'
    },
    {
      emoji: '🍅',
      title: 'Random DIY page 4',
      url: 'https://www.youtube.com/watch?v=qiYEDf6Kjls',
      description: 'Discover new worlds through reading'
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Snowflakes */}
      <div className="snowflakes-container absolute inset-0 pointer-events-none overflow-hidden">
        {snowflakes.map((flake) => (
          <Snowflake key={flake.id} {...flake} />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-8 md:py-12 flex flex-col items-center justify-center min-h-screen">
        {/* Dancing Characters */}
        <DancingCharacters />

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-3 md:mb-4 drop-shadow-lg px-4">
          Some pages for inspiration! 🎅
        </h1>

        {/* Gift Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full max-w-6xl px-2 sm:px-0">
          {giftLinks.map((gift, index) => (
            <GiftLink key={index} {...gift} />
          ))}
        </div>

        {/* Footer Message */}
        <div className="mt-8 md:mt-12 lg:mt-16 text-center px-4">
          <img src={obiImage} alt="Obi-Wan" className="mx-auto mb-4 rounded-lg max-w-xs w-full fade-image" />
          <p className="text-white/70 text-md font-bold sm:text-base md:text-lg">
           I sense great pizza in your future
          </p>
          <img src={kkpImage} alt="Pizza" className="mx-auto mt-4 rounded-lg max-w-xs w-full fade-image" />
        </div>
      </div>
    </div>
  )
}

export default App

