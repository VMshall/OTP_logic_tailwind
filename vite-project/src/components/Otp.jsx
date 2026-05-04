import { useState, useRef } from "react";

const OtpBox = () => {
    const OtpLength = 6;
    const [otp, setOtp] = useState(Array(OtpLength).fill(""));
    const inputRefs = useRef([]);

    const handleChange = (value, index) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < OtpLength - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && otp[index] === "" && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    return (
        <div className="flex gap-3">
            {otp.map((digit, index) => (
                <input
                    key={index}
                    type="text"
                    value={digit}
                    maxLength={1}
                    inputMode="numeric"
                    pattern="\d*"
                    ref={(el) => (inputRefs.current[index] = el)}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-14 h-14 text-center text-2xl rounded-lg bg-[#0D3B73] border border-gray-400 outline-none text-white"
                />
            ))}
        </div>
    );
};

export default OtpBox;