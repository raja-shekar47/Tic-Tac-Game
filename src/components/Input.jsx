import React from "react";

const Input = ({ onChange, value }) => {
  return (
    <input
      onChange={onChange}
      type="text"
      value={value}
      placeholder="Enter your name"
      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all shadow-sm"
    />
  );
};

export default Input;
