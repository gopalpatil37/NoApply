import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t-2 border-blue-600 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <div className="font-sora font-extrabold text-2xl tracking-tight mb-3">
              No<span className="text-blue-600">Apply</span>
            </div>
            <p className="text-base text-gray-500 leading-relaxed max-w-[220px]">
              The reverse job board. Let companies come to you.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4 mt-5">
              {/* Instagram */}
              <a href="https://instagram.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="3" />
                  <path d="M7 10v7M7 7v.01M12 17v-4c0-1.1.9-2 2-2s2 .9 2 2v4M12 10v7" />
                </svg>
              </a>
              {/* Twitter/X */}
              <a href="https://twitter.com" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-base font-bold text-gray-900 mb-4">Product</h4>
            <div className="space-y-2.5">
              <a href="/#how-it-works" className="block text-base text-gray-500 hover:text-blue-600 transition-colors">
                How it works
              </a>
              <Link to="/browse" className="block text-base text-gray-500 hover:text-blue-600 transition-colors">
                Browse Talent
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-base font-bold text-gray-900 mb-4">Company</h4>
            <div className="space-y-2.5">
              <Link to="/about" className="block text-base text-gray-500 hover:text-blue-600 transition-colors">
                About
              </Link>
              <Link to="/contact" className="block text-base text-gray-500 hover:text-blue-600 transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-base font-bold text-gray-900 mb-4">Legal</h4>
            <div className="space-y-2.5">
              <Link to="/privacy" className="block text-base text-gray-500 hover:text-blue-600 transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="block text-base text-gray-500 hover:text-blue-600 transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-blue-100">
          <p className="text-sm text-gray-400">© 2025 NoApply, Inc. All rights reserved.</p>
          <p className="text-sm text-gray-400 mt-2 sm:mt-0">Made with ❤️ in India</p>
        </div>
      </div>
    </footer>
  )
}