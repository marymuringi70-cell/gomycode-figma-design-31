export function Heroimage() {
  return (
    <div className="relative min-w-fit flex-2 ml-auto p-6  "> {/* mx-auto centers the whole group */}
      
      {/* 1. THE LADY (The Base) */}
      <div className="w-[300px]"> 
        <img src="/Lady-image.png" alt="Lady" className="w-full" />
      </div>

      {/* 2. THE STROKE (The Outline) */}
      <div className="absolute inset-0 pointer-events-none">
        <img src="/Stroke.png" alt="" className="w-full h-full" />
      </div>

      {/* 3. BOTTOM LEFT STAR */}
      <div className="absolute -bottom-0 -right-1 w-20">
        <img src="/Soft-Star.png" alt="Star" />
      </div>

      {/* 4. TOP RIGHT STAR */}
      <div className="absolute -top-0 left-12 w-14 z-10">
        <img src="/Star-6.png" alt="Star" />
      </div>

    </div>
  );
}