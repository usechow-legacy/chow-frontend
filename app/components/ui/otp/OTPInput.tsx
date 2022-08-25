import React, { useState } from "react";

type Props = {};

export default function OTPInput({}: Props) {
  const [otp, setOtp] = useState<Array<string>>(new Array(6).fill(""));

  return (
    <div className="flex flex-row items-center justify-center w-full space-x-2">
      {otp.map((_, index) => {
        return (
          <React.Fragment key={index}>
            <input
              placeholder="0"
              className="flex items-center justify-center h-16 text-xl font-semibold text-center text-black border rounded-sm placeholder:text-gray-84 w-14 border-gray-94 focus:outline-none focus:border-gray-100"
              type="tel"
              name={`otp_${index}`}
              id={`otp_${index}`}
              maxLength={1}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
}
