import Hero from './components/Hero'
import Overview from './components/Overview'
import SpeedCard from './components/SpeedCard'
import { FaTwitter, FaGithub, FaDiscord, FaTelegram, FaMedium, FaLinkedin } from 'react-icons/fa'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <Overview />
      <SpeedCard />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">
              Ready to Explore?
            </h3>
            <p className="text-gray-400 mb-6 max-w-2xl mx-auto text-sm sm:text-base px-2">
              This is a beginner-friendly overview created for the Injective Builder Break community event. Learn more about building on Injective at the official website.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-8">
              <a
                href="https://injective.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors text-sm sm:text-base"
              >
                Official Website
              </a>
              <a
                href="https://docs.injective.network"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors text-sm sm:text-base"
              >
                Documentation
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6">
            {/* Injective Social Media */}
            <div className="mb-6 text-center">
              <h4 className="text-base sm:text-lg font-semibold mb-3 text-gray-300">Injective</h4>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                <a
                  href="https://twitter.com/injective"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-all duration-300 hover:scale-110"
                  aria-label="Injective Twitter"
                >
                  <FaTwitter className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://github.com/InjectiveLabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gray-100 transition-all duration-300 hover:scale-110"
                  aria-label="Injective GitHub"
                >
                  <FaGithub className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://discord.gg/injective"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-indigo-400 transition-all duration-300 hover:scale-110"
                  aria-label="Injective Discord"
                >
                  <FaDiscord className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://t.me/joininjective"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-500 transition-all duration-300 hover:scale-110"
                  aria-label="Injective Telegram"
                >
                  <FaTelegram className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://blog.injective.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-green-400 transition-all duration-300 hover:scale-110"
                  aria-label="Injective Blog"
                >
                  <FaMedium className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </div>

            {/* Ninja Labs Social Media */}
            <div className="mb-4 text-center">
              <h4 className="text-base sm:text-lg font-semibold mb-3 text-gray-300">Ninja Labs</h4>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                <a
                  href="https://twitter.com/ninjalabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-all duration-300 hover:scale-110"
                  aria-label="Ninja Labs Twitter"
                >
                  <FaTwitter className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://github.com/ninjalabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gray-100 transition-all duration-300 hover:scale-110"
                  aria-label="Ninja Labs GitHub"
                >
                  <FaGithub className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="https://linkedin.com/company/ninjalabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-600 transition-all duration-300 hover:scale-110"
                  aria-label="Ninja Labs LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
