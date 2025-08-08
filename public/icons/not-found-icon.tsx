import React from 'react'

export default function Notfoundicon() {
    return (
        <div className="mx-auto mb-10 max-w-lg">
            <svg
                className="mx-auto h-auto w-full max-w-md"
                viewBox="0 0 500 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* 404 text */}
                <path
                    d="M140 120 L140 180 L180 180 L180 120 L200 120 L200 200 L120 200 L120 120 Z"
                    fill="#d6d2c4"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <circle cx="250" cy="160" r="40" fill="#d6d2c4" stroke="#b8860b" strokeWidth="2" />
                <path
                    d="M320 120 L320 180 L360 180 L360 120 L380 120 L380 200 L300 200 L300 120 Z"
                    fill="#d6d2c4"
                    stroke="#b8860b"
                    strokeWidth="2"
                />

                {/* Broken/misplaced furniture */}
                <rect
                    x="150"
                    y="220"
                    width="60"
                    height="40"
                    rx="2"
                    transform="rotate(-15 150 220)"
                    fill="#e8e6d9"
                    stroke="#b8860b"
                    strokeWidth="2"
                />

                {/* Tilted picture frame */}
                <rect
                    x="300"
                    y="220"
                    width="50"
                    height="70"
                    rx="2"
                    transform="rotate(15 300 220)"
                    fill="#e8e6d9"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <line
                    x1="310"
                    y1="235"
                    x2="340"
                    y2="245"
                    stroke="#b8860b"
                    strokeWidth="1"
                    transform="rotate(15 310 235)"
                />
                <line
                    x1="315"
                    y1="255"
                    x2="345"
                    y2="265"
                    stroke="#b8860b"
                    strokeWidth="1"
                    transform="rotate(15 315 255)"
                />

                {/* Confused designer figure */}
                <circle cx="250" cy="80" r="15" fill="#b8860b" />
                <rect x="245" y="95" width="10" height="25" rx="2" fill="#b8860b" />
                <line x1="250" y1="120" x2="235" y2="140" stroke="#b8860b" strokeWidth="2" />
                <line x1="250" y1="120" x2="265" y2="140" stroke="#b8860b" strokeWidth="2" />
                <line x1="240" y1="105" x2="225" y2="115" stroke="#b8860b" strokeWidth="2" />
                <line x1="260" y1="105" x2="275" y2="115" stroke="#b8860b" strokeWidth="2" />
                <path d="M245 75 C245 70, 255 70, 255 75" stroke="#f5f5dc" strokeWidth="1" fill="none" />
                <circle cx="245" cy="80" r="2" fill="#f5f5dc" />
                <circle cx="255" cy="80" r="2" fill="#f5f5dc" />
            </svg>
        </div>
    )
}
