import React from "react";

interface MobileContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function MobileContainer({ children, className = "" }: MobileContainerProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className={`w-full max-w-[400px] min-h-[800px] bg-background shadow-2xl rounded-[2rem] overflow-hidden ${className}`}>
        {children}
      </div>
    </div>
  );
}
