export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-50/80 to-gray-100/60 border-t border-gray-200/40 py-12 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center shadow-md shadow-red-500/15">
              <span className="text-white font-black text-sm">F</span>
            </div>
            <span className="text-gray-900 font-black text-sm">
              FELISTUS
              <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
                TV
              </span>
            </span>
          </div>
          <p className="text-gray-400 text-xs tracking-wider">
            © {new Date().getFullYear()} Felistus TV. All rights reserved.
            Proudly Zambian. 🇿🇲
          </p>
        </div>
      </div>
    </footer>
  );
}
