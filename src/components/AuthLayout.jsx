import React from "react";

const AuthLayout = ({ children, leftContent, bgColor = "bg-[#F5F7FF]" }) => {
  return (
    <div className="flex min-h-screen w-full bg-white">
      {/* LEFT SIDE - MUST HAVE RELATIVE */}
      <div
        className={`hidden lg:flex lg:w-1/2 ${bgColor} relative flex-col justify-center px-12 xl:px-24 overflow-hidden`}
      >
        {leftContent}
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-8 py-12 relative">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
};

export default AuthLayout;
