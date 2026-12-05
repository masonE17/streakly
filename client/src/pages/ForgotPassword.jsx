import logo from "../assets/StreaklyTransparent.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

import { Link } from "react-router";
import { useState } from "react";

export default function ForgotPassword() {
    const [isSent, setIsSent] = useState(false);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-110">
                <div className="flex flex-row justify-center items-center gap-1 mb-3">
                    <img src={ logo } alt="Streakly Logo" className="w-16 h-16" />
                    <p className="text-[#1B1F1A] font-semibold text-[28px]">Streakly</p>
                </div>
                {isSent ? (
                    <>
                        <div className="border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] overflow-hidden">
                        <div className="flex flex-col justify-center items-center p-7">
                            <p className="font-semibold text-[28px] text-[#1B1F1A] text-center">Check your inbox</p>
                            <p className="text-[15px] text-[#5A6058] text-center">If you have an account with that email, a reset link is on its way. Do not forget to check your spam folder.</p>
                        </div>
                        <div className="w-full flex justify-center items-center py-3 border-t border-[#DDE0D8] bg-[#F9FAF7]">
                            <Link to="/join" className="text-[14px] text-[#5A6058] hover:text-[#2F6B47] hover:cursor-pointer hover:underline p-1"><FontAwesomeIcon icon={faArrowLeft} className="mr-1"/>Back to log in</Link>
                        </div>
                    </div>
                    </>
                ) : (
                    <>
                        <div className="border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] overflow-hidden">
                            <div className="p-7">
                                <p className="font-semibold text-[28px] text-[#1B1F1A]">Forgot your password?</p>
                                <p className="text-[15px] text-[#5A6058]">No worries, we will send you a link.</p>
                                <div className="mt-5">
                                    <p className="text-[14px] text-[#1B1F1A]">Email</p>
                                    <input type="text" placeholder="you@example.com" className="w-full border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-2 mt-1 mb-3 outline-none focus:border-[#2F6B47] focus:ring-1 focus:ring-[#2F6B47]" />
                                </div>
                                <button className="w-full bg-[#2F6B47] text-[#FFFFFF] font-semibold text-[16px] rounded-[10px] p-3 mt-3 hover:bg-[#1F4A31]" onClick={() => setIsSent(true)}>Send reset link</button>
                            </div>
                            <div className="w-full flex justify-center items-center py-3 border-t border-[#DDE0D8] bg-[#F9FAF7]">
                                <Link to="/join" className="text-[14px] text-[#5A6058] hover:text-[#2F6B47] hover:cursor-pointer hover:underline p-1"><FontAwesomeIcon icon={faArrowLeft} className="mr-1"/>Back to log in</Link>
                            </div>  
                        </div>  
                    </>
                )}
                <div className="w-full flex flex-row justify-center items-center mt-7">
                    <p className="text-[13px] text-[#5A6058]">Sign-in handled by Supabase Authentication</p>
                </div>
            </div>
        </div>
    );
}
