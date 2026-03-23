"use client"

export function BackgroundShapes() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4FBF7] via-[#E8F5ED] to-[#54C588]/20" />
      
      {/* Sail shape - top right */}
      <svg
        className="absolute -top-20 -right-20 w-80 h-80 opacity-[0.08]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M100 20 C140 60 160 120 100 180 C80 140 80 80 100 20"
          fill="#056000"
        />
      </svg>
      
      {/* Wave shape - bottom left */}
      <svg
        className="absolute -bottom-10 -left-20 w-96 h-48 opacity-[0.06]"
        viewBox="0 0 400 200"
        fill="none"
      >
        <path
          d="M0 100 Q100 50 200 100 T400 100 L400 200 L0 200 Z"
          fill="#54C588"
        />
      </svg>
      
      {/* Small sail accent - bottom right */}
      <svg
        className="absolute bottom-40 right-10 w-24 h-24 opacity-[0.05]"
        viewBox="0 0 100 100"
        fill="none"
      >
        <path
          d="M50 10 C70 30 80 60 50 90 C40 70 40 40 50 10"
          fill="#0A6600"
        />
      </svg>
      
      {/* Navigation line accent - top left */}
      <svg
        className="absolute top-1/4 left-5 w-16 h-32 opacity-[0.04]"
        viewBox="0 0 50 100"
        fill="none"
      >
        <path
          d="M25 0 L25 100"
          stroke="#056000"
          strokeWidth="2"
          strokeDasharray="8 4"
        />
        <circle cx="25" cy="100" r="5" fill="#056000" />
      </svg>
      
      {/* Wave curve - middle right */}
      <svg
        className="absolute top-1/2 -right-10 w-40 h-40 opacity-[0.04] -translate-y-1/2"
        viewBox="0 0 150 150"
        fill="none"
      >
        <path
          d="M0 75 Q37.5 25 75 75 T150 75"
          stroke="#54C588"
          strokeWidth="3"
          fill="none"
        />
      </svg>
    </div>
  )
}
