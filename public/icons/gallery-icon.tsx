import React from 'react'

export default function Galleryicon() {
    return (
        <div className="mx-auto mb-10 max-w-lg">
            <svg
                className="mx-auto h-auto w-full max-w-md"
                viewBox="0 0 500 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Gallery frames */}
                <rect x="100" y="50" width="80" height="100" rx="2" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />
                <rect x="110" y="60" width="60" height="80" rx="1" fill="#d6d2c4" stroke="#b8860b" strokeWidth="1" />
                <line x1="140" y1="60" x2="140" y2="140" stroke="#b8860b" strokeWidth="1" />
                <line x1="110" y1="100" x2="170" y2="100" stroke="#b8860b" strokeWidth="1" />

                <rect x="210" y="40" width="80" height="120" rx="2" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />
                <rect x="220" y="50" width="60" height="100" rx="1" fill="#d6d2c4" stroke="#b8860b" strokeWidth="1" />
                <circle cx="250" cy="100" r="20" fill="#f5f5dc" stroke="#b8860b" strokeWidth="1" />

                <rect x="320" y="60" width="100" height="80" rx="2" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />
                <rect x="330" y="70" width="80" height="60" rx="1" fill="#d6d2c4" stroke="#b8860b" strokeWidth="1" />
                <path d="M330 110 L350 90 L370 100 L390 70 L410 100" stroke="#b8860b" strokeWidth="1" fill="none" />
                <circle cx="350" cy="85" r="5" fill="#f5f5dc" stroke="#b8860b" strokeWidth="1" />
            </svg>
        </div>
    )
}
