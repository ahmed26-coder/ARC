import React from 'react'

export default function Productsicon() {
    return (
        <div className="mx-auto mb-10 max-w-lg">
            <svg
                className="mx-auto h-auto w-full max-w-md"
                viewBox="0 0 500 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Chair */}
                <path
                    d="M120 150 L140 150 L140 100 C140 80, 160 80, 180 80 C200 80, 220 80, 220 100 L220 150 L240 150 L240 160 L120 160 L120 150"
                    fill="#e8e6d9"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <path
                    d="M140 100 C140 90, 160 90, 180 90 C200 90, 220 90, 220 100"
                    fill="none"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <line x1="140" y1="120" x2="220" y2="120" stroke="#b8860b" strokeWidth="2" />

                {/* Table */}
                <rect x="280" y="120" width="100" height="10" rx="2" fill="#d6d2c4" stroke="#b8860b" strokeWidth="2" />
                <rect x="290" y="130" width="10" height="30" fill="#d6d2c4" stroke="#b8860b" strokeWidth="2" />
                <rect x="360" y="130" width="10" height="30" fill="#d6d2c4" stroke="#b8860b" strokeWidth="2" />

                {/* Lamp */}
                <line x1="350" y1="40" x2="350" y2="80" stroke="#b8860b" strokeWidth="2" />
                <path d="M320 80 L350 120 L380 80 Z" fill="#f5f5dc" stroke="#b8860b" strokeWidth="2" />
                <line x1="350" y1="40" x2="370" y2="40" stroke="#b8860b" strokeWidth="2" />
                <circle cx="370" cy="40" r="10" fill="#e8e6d9" stroke="#b8860b" strokeWidth="2" />

                {/* Vase */}
                <path
                    d="M180 40 C180 40, 170 50, 170 70 C170 90, 190 90, 190 70 C190 50, 180 40, 180 40"
                    fill="#d6d2c4"
                    stroke="#b8860b"
                    strokeWidth="2"
                />
                <path d="M175 40 C175 30, 185 30, 185 40" fill="none" stroke="#b8860b" strokeWidth="1" />
                <line x1="180" y1="20" x2="180" y2="40" stroke="#b8860b" strokeWidth="1" />
                <path d="M175 25 C170 20, 190 20, 185 25" fill="none" stroke="#b8860b" strokeWidth="1" />
            </svg>
        </div>
    )
}
