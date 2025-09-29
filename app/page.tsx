import NavBar from '@/components/layout/NavBar'
export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      {/* Hero Section - 60% White, 30% Light Gray, 10% Accent */}
      <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 flex items-center justify-center pt-20 px-4">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Content Card with Shadow and Rounded Borders */}
          <div className="bg-white rounded-3xl shadow-2xl p-16 border border-gray-100 hover:shadow-3xl transition-all duration-500">
            <div className="bg-gray-50 rounded-2xl p-8 mb-8 shadow-inner">
              <h1 className="text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Welcome to Our App
              </h1>
              <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                Your journey starts here with elegance and simplicity
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="bg-red-600 text-white px-12 py-4 rounded-2xl font-semibold text-lg hover:bg-red-700 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                Get Started
              </button>
              <button className="bg-gray-100 text-gray-800 px-12 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-200 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gray-200">
                Learn More
              </button>
            </div>
          </div>
          
          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <div className="w-8 h-8 bg-red-600 rounded-lg"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Modern Design</h3>
              <p className="text-gray-600 leading-relaxed">Clean and professional interface with attention to detail</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <div className="w-8 h-8 bg-red-600 rounded-lg"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Reliable</h3>
              <p className="text-gray-600 leading-relaxed">Built with modern technology and best practices</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <div className="w-8 h-8 bg-red-600 rounded-lg"></div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Secure</h3>
              <p className="text-gray-600 leading-relaxed">Your data is protected with enterprise-grade security</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
