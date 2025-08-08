import React from 'react'

export default function Testimonialsicon() {
    return (
        <div className="mx-auto mb-10 max-w-lg">
            <svg
                className="mx-auto h-auto w-full max-w-md"
                viewBox="0 0 500 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Quote marks and stars */}
                <path
                    d="M100 80 L120 80 L120 120 L80 120 L80 100 C80 60, 120 60, 120 60"
                    fill="none"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <path
                    d="M140 80 L160 80 L160 120 L120 120 L120 100 C120 60, 160 60, 160 60"
                    fill="none"
                    stroke="#b8860b"
                    strokeWidth="2"
                />

                <path
                    d="M340 80 L360 80 L360 120 L320 120 L320 100 C320 60, 360 60, 360 60"
                    fill="none"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <path
                    d="M380 80 L400 80 L400 120 L360 120 L360 100 C360 60, 400 60, 400 60"
                    fill="none"
                    stroke="#b8860b"
                    strokeWidth="2"
                />

                {/* Stars */}
                <path
                    d="M200 50 L205 65 L220 65 L210 75 L215 90 L200 80 L185 90 L190 75 L180 65 L195 65 Z"
                    fill="#d6d2c4"
                    stroke="#b8860b"
                    strokeWidth="1"
                />
                <path
                    d="M250 40 L255 55 L270 55 L260 65 L265 80 L250 70 L235 80 L240 65 L230 55 L245 55 Z"
                    fill="#d6d2c4"
                    stroke="#b8860b"
                    strokeWidth="1"
                />
                <path
                    d="M300 50 L305 65 L320 65 L310 75 L315 90 L300 80 L285 90 L290 75 L280 65 L295 65 Z"
                    fill="#d6d2c4"
                    stroke="#b8860b"
                    strokeWidth="1"
                />

                {/* Speech bubbles */}
                <rect x="180" y="100" width="140" height="60" rx="10" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />
                <path d="M200 160 L210 140 L230 140" fill="none" stroke="#b8860b" strokeWidth="2" />

                <rect x="220" y="110" width="60" height="5" rx="2" fill="#d6d2c4" />
                <rect x="220" y="125" width="80" height="5" rx="2" fill="#d6d2c4" />
                <rect x="220" y="140" width="70" height="5" rx="2" fill="#d6d2c4" />
            </svg>
        </div>
    )
}
