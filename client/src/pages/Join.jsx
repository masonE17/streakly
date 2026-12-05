import logo from "../assets/StreaklyTransparent.png";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

import { Link } from "react-router";
import { useState } from "react";

export default function Join() {
    const [isJoining, setIsJoining] = useState(false);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="w-110">
                <div className="flex flex-row justify-center items-center gap-1 mb-3">
                    <img src={ logo } alt="Streakly Logo" className="w-16 h-16" />
                    <p className="text-[#1B1F1A] font-semibold text-[28px]">Streakly</p>
                </div>
                <div className="border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] overflow-hidden">
                    <div className="p-7">
                        {isJoining ? (
                            <>
                                <p className="font-semibold text-[28px] text-[#1B1F1A]">Create your account!</p>
                                <p className="text-[15px] text-[#5A6058]">Start building habits that stick.</p>
                                <div className="mt-5">
                                    <p className="text-[14px] text-[#1B1F1A]">Username</p>
                                    <input type="text" placeholder="you" className="w-full border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-2 mt-1 mb-3 outline-none focus:border-[#2F6B47] focus:ring-1 focus:ring-[#2F6B47]" />
                                </div>
                                <div className="mt-1">
                                    <p className="text-[14px] text-[#1B1F1A]">Email</p>
                                    <input type="text" placeholder="you@example.com" className="w-full border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-2 mt-1 mb-3 outline-none focus:border-[#2F6B47] focus:ring-1 focus:ring-[#2F6B47]" />
                                </div>
                                <div className="mt-1">
                                    <p className="text-[14px] text-[#1B1F1A]">Password</p>
                                    <input type="password" placeholder="••••••••" className="w-full border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-2 mt-1 mb-3 outline-none focus:border-[#2F6B47] focus:ring-1 focus:ring-[#2F6B47]" />
                                </div>
                                <button className="w-full bg-[#2F6B47] text-[#FFFFFF] font-semibold text-[16px] rounded-[10px] p-3 mt-3 mb-5 hover:bg-[#1F4A31]">Create Account</button>
                                <div className="w-full flex flex-row justify-center items-center">
                                    <p className="text-[15px] text-[#5A6058] mt-1">Already have an account? <button className="text-[15px] text-[#2F6B47] underline hover:cursor-pointer" onClick={() => setIsJoining(false)}>Log in</button></p>
                                </div>
                            </>
                        ) : (
                            <>
                                <p className="font-semibold text-[28px] text-[#1B1F1A]">Welcome back!</p>
                                <p className="text-[15px] text-[#5A6058]">Log in to keep your streaks going.</p>
                                <div className="mt-5">
                                    <p className="text-[14px] text-[#1B1F1A]">Email</p>
                                    <input type="text" placeholder="you@example.com" className="w-full border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-2 mt-1 mb-3 outline-none focus:border-[#2F6B47] focus:ring-1 focus:ring-[#2F6B47]" />
                                </div>
                                <div className="mt-1">
                                    <div className="w-full flex flex-row justify-between items-center">
                                        <p className="text-[14px] text-[#1B1F1A]">Password</p>
                                        <Link to="/forgot-password" className="text-[14px] text-[#2F6B47] underline hover:cursor-pointer">Forgot Password?</Link>
                                    </div>
                                    <input type="password" placeholder="••••••••" className="w-full border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-2 mt-1 mb-3 outline-none focus:border-[#2F6B47] focus:ring-1 focus:ring-[#2F6B47]" />
                                </div>
                                <button className="w-full bg-[#2F6B47] text-[#FFFFFF] font-semibold text-[16px] rounded-[10px] p-3 mt-3 mb-5 hover:bg-[#1F4A31]">Log In</button>
                                <div className="w-full flex flex-row justify-center items-center">
                                    <p className="text-[15px] text-[#5A6058] mt-1">New to Streakly? <button className="text-[15px] text-[#2F6B47] underline hover:cursor-pointer" onClick={() => setIsJoining(true)}>Create an account</button></p>
                                </div>
                            </>
                        )}
                    </div>
                    <div className="w-full flex justify-center items-center py-3 border-t border-[#DDE0D8] bg-[#F9FAF7]">
                        <Link to="/" className="text-[14px] text-[#5A6058] hover:text-[#2F6B47] hover:cursor-pointer hover:underline p-1"><FontAwesomeIcon icon={faArrowLeft} className="mr-1"/>Back to home</Link>
                    </div>
                </div>
                <div className="w-full flex flex-row justify-center items-center mt-7">
                    <p className="text-[13px] text-[#5A6058]">Sign-in handled by Supabase Authentication</p>
                </div>
            </div>
        </div>
    );
}