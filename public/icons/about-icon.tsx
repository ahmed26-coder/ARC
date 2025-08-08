import React from 'react'

export default function Abouticon() {
    return (
        <div className="mx-auto mb-10 max-w-lg">
            <svg
                className="mx-auto h-auto w-full max-w-md"
                viewBox="0 0 500 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Building/Company */}
                <rect x="150" y="80" width="200" height="120" rx="2" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />

                {/* Windows */}
                <rect x="170" y="100" width="40" height="40" rx="1" fill="#f5f5dc" stroke="#b8860b" strokeWidth="2" />
                <rect x="230" y="100" width="40" height="40" rx="1" fill="#f5f5dc" stroke="#b8860b" strokeWidth="2" />
                <rect x="290" y="100" width="40" height="40" rx="1" fill="#f5f5dc" stroke="#b8860b" strokeWidth="2" />

                {/* Door */}
                <rect x="230" y="160" width="40" height="40" rx="1" fill="#d6d2c4" stroke="#b8860b" strokeWidth="2" />
                <circle cx="260" cy="180" r="3" fill="#b8860b" />

                {/* Roof */}
                <path d="M140 80 L250 30 L360 80" stroke="#b8860b" strokeWidth="2" fill="#d6d2c4" />

                {/* People silhouettes */}
                <circle cx="120" cy="170" r="15" fill="#b8860b" />
                <rect x="115" y="185" width="10" height="20" rx="2" fill="#b8860b" />
                <line x1="120" y1="205" x2="110" y2="225" stroke="#b8860b" strokeWidth="2" />
                <line x1="120" y1="205" x2="130" y2="225" stroke="#b8860b" strokeWidth="2" />
                <line x1="110" y1="195" x2="95" y2="205" stroke="#b8860b" strokeWidth="2" />
                <line x1="130" y1="195" x2="145" y2="205" stroke="#b8860b" strokeWidth="2" />

                <circle cx="380" cy="170" r="15" fill="#b8860b" />
                <rect x="375" y="185" width="10" height="20" rx="2" fill="#b8860b" />
                <line x1="380" y1="205" x2="370" y2="225" stroke="#b8860b" strokeWidth="2" />
                <line x1="380" y1="205" x2="390" y2="225" stroke="#b8860b" strokeWidth="2" />
                <line x1="370" y1="195" x2="355" y2="205" stroke="#b8860b" strokeWidth="2" />
                <line x1="390" y1="195" x2="405" y2="205" stroke="#b8860b" strokeWidth="2" />
            </svg>
        </div>
    )
}
