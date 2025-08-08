import React from 'react'

export default function Categoriesicon() {
    return (
        <div className="mx-auto mb-10 max-w-lg">
            <svg
                className="mx-auto h-auto w-full max-w-md"
                viewBox="0 0 500 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Design Icon */}
                <circle cx="150" cy="100" r="50" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />
                <path
                    d="M130 80 C140 70, 160 70, 170 80 C180 90, 180 110, 170 120 C160 130, 140 130, 130 120 C120 110, 120 90, 130 80"
                    fill="none"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <circle cx="150" cy="100" r="5" fill="#b8860b" />

                {/* Contracting Icon */}
                <rect x="225" y="50" width="50" height="100" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />
                <rect x="235" y="70" width="15" height="20" fill="#d6d2c4" stroke="#b8860b" strokeWidth="1" />
                <rect x="255" y="70" width="15" height="20" fill="#d6d2c4" stroke="#b8860b" strokeWidth="1" />
                <rect x="235" y="100" width="15" height="20" fill="#d6d2c4" stroke="#b8860b" strokeWidth="1" />
                <rect x="255" y="100" width="15" height="20" fill="#d6d2c4" stroke="#b8860b" strokeWidth="1" />
                <path d="M225 50 L250 30 L275 50" fill="#d6d2c4" stroke="#b8860b" strokeWidth="2" />

                {/* Sales Icon */}
                <rect x="325" y="70" width="50" height="60" rx="2" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />
                <rect x="315" y="70" width="70" height="10" rx="2" fill="#d6d2c4" stroke="#b8860b" strokeWidth="2" />
                <line x1="340" y1="80" x2="340" y2="130" stroke="#b8860b" strokeWidth="1" />
                <line x1="360" y1="80" x2="360" y2="130" stroke="#b8860b" strokeWidth="1" />
                <line x1="325" y1="95" x2="375" y2="95" stroke="#b8860b" strokeWidth="1" />
                <line x1="325" y1="110" x2="375" y2="110" stroke="#b8860b" strokeWidth="1" />
            </svg>
        </div>
    )
}
