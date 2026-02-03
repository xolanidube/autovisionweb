'use client'

const spyModes = [
  { name: 'UIA', color: '#FF0000', desc: 'Modern UI Automation API - Works with WPF, UWP, and modern Windows apps' },
  { name: 'MSAA', color: '#00FF00', desc: 'Legacy Microsoft Active Accessibility - For older Win32 applications' },
  { name: 'Win32', color: '#0000FF', desc: 'Direct Windows API calls - SendMessage, GetWindowText, EnumChildWindows' },
  { name: 'WM_HOOK', color: '#FFA500', desc: 'Window message interception - Capture all WM_* messages in real-time' },
  { name: 'RENDER_HOOK', color: '#800080', desc: 'DirectX/GDI graphics capture - Hook rendering pipelines directly' },
  { name: 'HID_DEVICE', color: '#FFFF00', desc: 'Raw hardware input - Low-level keyboard and mouse control' },
  { name: 'MEM_SCAN', color: '#00FFFF', desc: 'Memory pattern scanning - Find elements by memory signatures' },
  { name: 'KERNEL_TRACE', color: '#FF00FF', desc: 'ETW kernel events - System-level tracing and monitoring' },
  { name: 'VISION', color: '#FFD700', desc: 'Computer Vision + OCR - AI-powered element detection' },
  { name: 'COM_SPY', color: '#C0C0C0', desc: 'COM interface reflection - Automate Office and COM-based apps' },
  { name: 'FUSION', color: 'linear-gradient(90deg, #FF0000, #FFA500, #00FF00, #0000FF, #800080)', desc: 'Intelligent hybrid mode - Auto-selects best spy mode for 99%+ coverage' },
]

const features = [
  { title: 'Cross-Mode Fusion', desc: 'Automatically combines multiple spy modes for maximum element detection. If UIA fails, it falls back to MSAA, then Win32, then Vision.' },
  { title: 'Session Recording', desc: 'Record your automation workflows and replay them with intelligent element re-finding. Export to C#, Python, or JSON.' },
  { title: 'Native C++ Core', desc: 'Built with performance in mind. C++ core with .NET interop delivers sub-millisecond element detection.' },
  { title: 'Real-time Overlay', desc: 'Visual element highlighting with color-coded spy mode indicators. See exactly what AutoVision sees.' },
]

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800/50 rounded-full text-sm text-gray-300 mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              11 Spy Modes • Native C++ • Windows Automation
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">AutoVision</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              The most powerful Windows UI automation framework. 
              <span className="text-white font-semibold"> 11 spy modes</span> working together for 
              <span className="text-white font-semibold"> 99%+ application coverage</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#download" className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition">
                Download Beta
              </a>
              <a href="#modes" className="px-8 py-4 border border-gray-600 text-white font-semibold rounded-lg hover:bg-gray-800 transition">
                Explore Spy Modes
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-gray-800 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-white">11</div>
              <div className="text-gray-400 mt-1">Spy Modes</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">99%+</div>
              <div className="text-gray-400 mt-1">App Coverage</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">&lt;1ms</div>
              <div className="text-gray-400 mt-1">Detection Speed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">C++</div>
              <div className="text-gray-400 mt-1">Native Core</div>
            </div>
          </div>
        </div>
      </section>

      {/* Spy Modes */}
      <section id="modes" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">11 Spy Modes, One Framework</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Each spy mode uses a different technique to detect and interact with UI elements. 
              AutoVision automatically selects the best mode for each application.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {spyModes.map((mode) => (
              <div key={mode.name} className="spy-card">
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ background: mode.color }}
                  />
                  <h3 className="text-xl font-semibold text-white">{mode.name}</h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">{mode.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Built for Power Users</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Enterprise-grade automation with developer-friendly APIs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="spy-card">
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Automate Everything</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'RPA Testing', desc: 'Quality assurance for UiPath, Blue Prism, and Power Automate workflows.' },
              { title: 'Legacy Migration', desc: 'Screen-scrape data from legacy apps with no API access.' },
              { title: 'Desktop Testing', desc: 'End-to-end UI testing for Windows desktop applications.' },
              { title: 'Process Automation', desc: 'Automate repetitive tasks across any Windows application.' },
              { title: 'Data Extraction', desc: 'Extract text and data from any visible UI element.' },
              { title: 'Integration', desc: 'Connect applications that have no native integration options.' },
            ].map((item, i) => (
              <div key={i} className="spy-card text-center">
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="download" className="py-24 bg-gradient-to-br from-purple-900/30 via-black to-blue-900/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Automate?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            AutoVision is currently in private beta. Join the waitlist to get early access.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:xolani@autovision.dev?subject=AutoVision%20Beta%20Access" 
              className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
            >
              Request Beta Access
            </a>
            <a 
              href="https://github.com/xolanidube" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-gray-600 text-white font-semibold rounded-lg hover:bg-gray-800 transition"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500 text-sm">
          <p>© 2026 AutoVision. Built by <a href="https://xolani.dev" className="text-gray-300 hover:text-white">Xolani Dube</a>.</p>
          <p className="mt-2">Part of the <a href="https://nomion.xolani.dev" className="text-gray-300 hover:text-white">Nomion</a> automation suite.</p>
        </div>
      </footer>
    </main>
  )
}
