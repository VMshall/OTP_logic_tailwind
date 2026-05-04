import OtpBox from "./Otp";
import VerifyButton from "./VerifyButton";
import Timer from "./Timer";

const VerificationCard = () => {
    return (
        <div className="bg-[#002B5B] h-screen w-screen rounded-lg flex flex-col items-center justify-center text-white shadow-2xl">
            <h1 className="text-3xl font-semibold mb-10">webinar.gg</h1>
            <h2 className="text-4xl font-bold mb-4">Check your Email for Code</h2>
            <p className="text-gray-300 mb-8 text-center">
                Enter the verification code sent to your email
            </p>
            <OtpBox />
            <Timer />
            <VerifyButton />
            <p className="mt-4 text-gray-300">
                Can't find your email?
                <span className="underline cursor-pointer ml-1">Click here</span> to resend.
            </p>
        </div>
    );
};

export default VerificationCard;
