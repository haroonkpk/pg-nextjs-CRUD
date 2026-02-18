import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <div className="min-h-screen bg-gray-100 text-white flex justify-center items-center">{children}</div>;
};

export default layout;
