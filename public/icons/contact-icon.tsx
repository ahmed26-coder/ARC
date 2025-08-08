import React from 'react'

export default function Contacticon() {
    return (
        <div className="mx-auto mb-10 max-w-lg">
            <svg
                className="mx-auto h-auto w-full max-w-md"
                viewBox="0 0 500 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Envelope */}
                <rect x="100" y="60" width="300" height="150" rx="5" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />
                <path d="M100 70 L250 150 L400 70" stroke="#b8860b" strokeWidth="2" fill="none" />
                <path d="M100 210 L200 140" stroke="#b8860b" strokeWidth="2" />
                <path d="M400 210 L300 140" stroke="#b8860b" strokeWidth="2" />

                {/* Phone */}
                <rect x="180" y="20" width="60" height="100" rx="10" fill="#d6d2c4" stroke="#b8860b" strokeWidth="2" />
                <rect x="190" y="30" width="40" height="60" rx="2" fill="#f5f5dc" stroke="#b8860b" strokeWidth="1" />
                <circle cx="210" cy="105" r="8" fill="#f5f5dc" stroke="#b8860b" strokeWidth="1" />

                {/* Chat bubble */}
                <path
                    d="M320 40 C360 40, 380 40, 380 70 C380 100, 360 110, 320 110 C280 110, 260 100, 260 70 C260 40, 280 40, 320 40"
                    fill="#d6d2c4"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <circle cx="300" cy="75" r="5" fill="#b8860b" />
                <circle cx="320" cy="75" r="5" fill="#b8860b" />
                <circle cx="340" cy="75" r="5" fill="#b8860b" />

                {/* WhatsApp icon suggestion */}
                <circle cx="430" cy="40" r="20" fill="#b8860b" />
                <path d="M420 40 L430 50 L445 35" stroke="white" strokeWidth="2" fill="none" />
            </svg>
        </div>
    )
}
