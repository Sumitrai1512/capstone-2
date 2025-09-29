export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-20 w-20 border-4 border-gray-200 mx-auto mb-6"></div>
          <div className="animate-spin rounded-full h-20 w-20 border-4 border-gray-600 border-t-transparent absolute top-0 left-1/2 transform -translate-x-1/2"></div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3 animate-pulse">Loading...</h2>
        <p className="text-gray-600 text-lg animate-fade-in">Please wait while we prepare your workspace</p>
        <div className="flex justify-center mt-6 space-x-1">
          <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  )
}
