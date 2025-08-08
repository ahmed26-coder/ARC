import React from 'react'

export default function Homeicon() {
  return (
            <div className="mx-auto mb-10 max-w-lg">
              <svg
                className="mx-auto h-auto w-full max-w-md"
                viewBox="0 0 500 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Sofa */}
                <rect
                  x="100"
                  y="180"
                  width="300"
                  height="80"
                  rx="10"
                  fill="#D4B996"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw"
                />
                <rect
                  x="120"
                  y="170"
                  width="260"
                  height="20"
                  rx="5"
                  fill="#E5D3B3"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw delay-1"
                />
                <rect
                  x="90"
                  y="180"
                  width="20"
                  height="60"
                  rx="5"
                  fill="#E5D3B3"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw delay-1"
                />
                <rect
                  x="390"
                  y="180"
                  width="20"
                  height="60"
                  rx="5"
                  fill="#E5D3B3"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw delay-1"
                />

                {/* Coffee Table */}
                <rect
                  x="200"
                  y="270"
                  width="100"
                  height="10"
                  rx="2"
                  fill="#A0522D"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw delay-2"
                />
                <line
                  x1="210"
                  y1="270"
                  x2="210"
                  y2="290"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw delay-2"
                />
                <line
                  x1="290"
                  y1="270"
                  x2="290"
                  y2="290"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw delay-2"
                />

                {/* Pendant Light */}
                <line x1="250" y1="0" x2="250" y2="80" stroke="#774936" strokeWidth="2" className="animate-draw" />
                <path
                  d="M220 80 L250 120 L280 80 Z"
                  fill="#E5D3B3"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-float"
                />

                {/* Plant */}
                <rect
                  x="350"
                  y="240"
                  width="30"
                  height="40"
                  rx="2"
                  fill="#A0522D"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw delay-3"
                />
                <path
                  d="M365 240 C365 240, 380 210, 365 190 C350 210, 365 240, 365 240"
                  fill="#774936"
                  strokeWidth="2"
                  className="animate-sway"
                />
                <path
                  d="M365 240 C365 240, 350 210, 365 190 C380 210, 365 240, 365 240"
                  fill="#774936"
                  strokeWidth="2"
                  className="animate-sway"
                />

                {/* Picture Frame */}
                <rect
                  x="120"
                  y="80"
                  width="60"
                  height="80"
                  rx="2"
                  fill="#E5D3B3"
                  stroke="#774936"
                  strokeWidth="2"
                  className="animate-draw delay-2"
                />
                <line
                  x1="130"
                  y1="100"
                  x2="170"
                  y2="100"
                  stroke="#774936"
                  strokeWidth="1"
                  className="animate-draw delay-3"
                />
                <line
                  x1="130"
                  y1="120"
                  x2="170"
                  y2="120"
                  stroke="#774936"
                  strokeWidth="1"
                  className="animate-draw delay-3"
                />
                <line
                  x1="130"
                  y1="140"
                  x2="170"
                  y2="140"
                  stroke="#774936"
                  strokeWidth="1"
                  className="animate-draw delay-3"
                />
              </svg>
            </div>
  )
}
