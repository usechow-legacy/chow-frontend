import React, { useState } from "react";

type Props = {};

export default function OTPInput({}: Props) {
  const [otp, setOtp] = useState<Array<string>>(new Array(6).fill(""));

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.value) {
      if (element.nextSibling) {
        (element.nextSibling as HTMLInputElement)?.focus();
      }
    }
  };

  return (
    <div className="flex flex-row items-center justify-center w-full space-x-2">
      {otp.map((_, index) => (
        <input
          key={index}
          autoComplete="off"
          placeholder="0"
          className="flex items-center justify-center h-16 text-xl font-semibold text-center text-black border rounded-sm placeholder:text-gray-84 w-14 border-gray-94 focus:outline-none focus:border-gray-100"
          type="tel"
          name={`otp_${index}`}
          id={`otp_${index}`}
          value={otp[index]}
          maxLength={1}
          onChange={(e) => handleChange(e.target, index)}
          onFocus={(e) => e.target.select()}
        />
      ))}
    </div>
  );
}
