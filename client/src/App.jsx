import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import sprout from "./assets/sprout.svg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faX } from '@fortawesome/free-solid-svg-icons';
import { faFire } from '@fortawesome/free-solid-svg-icons';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import { faCircle } from '@fortawesome/free-regular-svg-icons';

import { useState } from "react";

export default function App() {
    const date = new Date();
    const dateFormatted = date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
    });

    const [isCreatingHabit, setIsCreatingHabit] = useState(false);
    const [selectedFrequency, setSelectedFrequency] = useState("daily");
    const [selectedColor, setSelectedColor] = useState("green");

    return (
        <div className="w-full min-h-screen flex flex-col">
            {/* Header */}
            <Header isToday={true} isStats={false} />

            {isCreatingHabit && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-110 flex items-center justify-center">
                    <div className="w-110 bg-[#FFFFFF] border border-[#DDE0D8] rounded-[10px]">
                        <div className="p-7">
                            <div className="w-full flex flex-row justify-between items-center">
                                <p className="font-semibold text-[24px] text-[#1B1F1A]">New habit</p>
                                <FontAwesomeIcon icon={faX} className="text-[#5A6058] hover:cursor-pointer" onClick={() => setIsCreatingHabit(false)} />
                            </div>
                            <div className="flex flex-col justify-center items-start mt-5">
                                <p className="font-semibold text-[14px] text-[#1B1F1A]">Habit name</p>
                                <input type="text" placeholder="Read 20 minutes" className="w-full border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-2 mt-1 mb-3 text-[#1B1F1A] placeholder:text-[#1B1F1A] placeholder:text-[14px] outline-none focus:border-[#2F6B47] focus:ring-1 focus:ring-[#2F6B47]" />
                            </div>
                            <div className="flex flex-col justify-center items-start mt-1">
                                <p className="font-semibold text-[14px] text-[#1B1F1A]">How often?</p>
                                <div className="flex flex-row justify-start items-center gap-3 mt-1 mb-3">
                                    <button type="button" className={`h-11 px-4 rounded-full border cursor-pointer ${selectedFrequency === "daily" ? "bg-[#E6F0E9] border-[#2F6B47] ring-1 ring-[#2F6B47] text-[#1F4A31] font-semibold text-[14px]" : "bg-[#FFFFFF] border-[#C9CDC4] text-[#1B1F1A] text-[14px]"}`} onClick={() => setSelectedFrequency("daily")}>Every day</button>
                                    <button type="button" className={`h-11 px-4 rounded-full border cursor-pointer ${selectedFrequency === "weekdays" ? "bg-[#E6F0E9] border-[#2F6B47] ring-1 ring-[#2F6B47] text-[#1F4A31] font-semibold text-[14px]" : "bg-[#FFFFFF] border-[#C9CDC4] text-[#1B1F1A] text-[14px]"}`} onClick={() => setSelectedFrequency("weekdays")}>Weekdays</button>
                                    <button type="button" className={`h-11 px-4 rounded-full border cursor-pointer ${selectedFrequency === "weekends" ? "bg-[#E6F0E9] border-[#2F6B47] ring-1 ring-[#2F6B47] text-[#1F4A31] font-semibold text-[14px]" : "bg-[#FFFFFF] border-[#C9CDC4] text-[#1B1F1A] text-[14px]"}`} onClick={() => setSelectedFrequency("weekends")}>Weekends</button>
                                </div>
                            </div>
                            <div className="flex flex-col justify-center items-start mt-1">
                                <p className="font-semibold text-[14px] text-[#1B1F1A]">Color</p>
                                <div className="w-full flex flex-row justify-start items-center gap-2 mt-1 mb-3">
                                    <div className="w-full flex flex-row justify-start items-center gap-3 mt-1 mb-3">
                                        <button type="button" className={`w-8 h-8 bg-[#2F6B47] rounded-full cursor-pointer ${selectedColor === "green" ? "ring-2 ring-[#2F6B47] ring-offset-2 ring-offset-white" : ""}`} onClick={() => setSelectedColor("green")}></button>
                                        <button type="button" className={`w-8 h-8 bg-[#1F5FA8] rounded-full cursor-pointer ${selectedColor === "blue" ? "ring-2 ring-[#1F5FA8] ring-offset-2 ring-offset-white" : ""}`} onClick={() => setSelectedColor("blue")}></button>
                                        <button type="button" className={`w-8 h-8 bg-[#B5531F] rounded-full cursor-pointer ${selectedColor === "orange" ? "ring-2 ring-[#B5531F] ring-offset-2 ring-offset-white" : ""}`} onClick={() => setSelectedColor("orange")}></button>
                                        <button type="button" className={`w-8 h-8 bg-[#5B3FA0] rounded-full cursor-pointer ${selectedColor === "purple" ? "ring-2 ring-[#5B3FA0] ring-offset-2 ring-offset-white" : ""}`} onClick={() => setSelectedColor("purple")}></button>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-row justify-end items-center gap-3 mt-5">
                                <button className="border border-[#DDE0D8] rounded-[5px] text-[#1B1F1A] text-[14px] font-semibold px-4 py-2 hover:bg-[#F9FAF7] hover:cursor-pointer" onClick={() => setIsCreatingHabit(false)}>Cancel</button>
                                <button className="bg-[#2F6B47] rounded-[5px] text-[#FFFFFF] text-[14px] font-semibold px-4 py-2 hover:bg-[#1F4A31] hover:cursor-pointer">Create habit</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Main */}
            <div className="w-full max-w-350 flex flex-row justify-center items-stretch mx-auto mt-5 mb-8 gap-5">
                <div className="w-full max-w-250 flex flex-col p-2">
                    <div className="w-full flex flex-row justify-between items-center px-3 pb-3">
                        <div className="flex flex-col justify-center items-start">
                            <p className="text-[#5A6058] text-[16px]">{ dateFormatted }</p>
                            <p className="font-semibold text-[#1B1F1A] text-[34px]">Todays Tasks</p>
                        </div>
                        <button className="w-30 bg-[#2F6B47] rounded-[5px] text-[#FFFFFF] text-[16px] font-semibold p-3 hover:bg-[#1F4A31]" onClick={() => setIsCreatingHabit(true)}>New habit</button>
                    </div>
                    <div className="w-full border-b-2 border-[#DDE0D8] mb-5"></div>
                    {/* Tasks out of 4 before new page */}
                    <div className="w-full flex-1 flex flex-col gap-3 mt-3">

                        <div className="w-full flex-1 flex flex-row justify-between items-center border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-4">
                            <div className="flex flex-row justify-center items-center gap-4">
                                <p className="text-[#2F6B47] text-[38px]"><FontAwesomeIcon icon={faCircleCheck} /></p>
                                <div className="flex flex-col justify-center items-start">
                                    <p className="font-semibold text-[#1B1F1A] text-[20px]">Read 20 minutes</p>
                                    <p className="text-[#5A6058] text-[14px] -mt-px">Every day</p>
                                </div>
                            </div>
                            <div className="flex flex-row justify-center items-center gap-4">
                                <p className="text-[#9A4A14] font-semibold"><FontAwesomeIcon icon={faFire} /> 5 days</p>
                                <p className="text-[#5A6058] hover:cursor-pointer hover:text-[#2F6B47] text-[18px]"><FontAwesomeIcon icon={faArrowRight} /></p>
                            </div>
                        </div>

                        <div className="w-full flex-1 flex flex-row justify-between items-center border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-4">
                            <div className="flex flex-row justify-center items-center gap-4">
                                <p className="text-[#2F6B47] text-[38px]"><FontAwesomeIcon icon={faCircleCheck} /></p>
                                <div className="flex flex-col justify-center items-start">
                                    <p className="font-semibold text-[#1B1F1A] text-[20px]">Drink 1/2 gallon of water</p>
                                    <p className="text-[#5A6058] text-[14px] -mt-px">Every day</p>
                                </div>
                            </div>
                            <div className="flex flex-row justify-center items-center gap-4">
                                <p className="text-[#9A4A14] font-semibold"><FontAwesomeIcon icon={faFire} /> 12 days</p>
                                <p className="text-[#5A6058] hover:cursor-pointer hover:text-[#2F6B47] text-[18px]"><FontAwesomeIcon icon={faArrowRight} /></p>
                            </div>
                        </div>

                        <div className="w-full flex-1 flex flex-row justify-between items-center border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-4">
                            <div className="flex flex-row justify-center items-center gap-4">
                                <p className="text-[#5A6058] text-[38px]"><FontAwesomeIcon icon={faCircle} /></p>
                                <div className="flex flex-col justify-center items-start">
                                    <p className="font-semibold text-[#1B1F1A] text-[20px]">Go for a 20 minute walk</p>
                                    <p className="text-[#5A6058] text-[14px] -mt-px">Every day</p>
                                </div>
                            </div>
                            <div className="flex flex-row justify-center items-center gap-4">
                                <p className="text-[#9A4A14] font-semibold"><FontAwesomeIcon icon={faFire} /> 3 days</p>
                                <p className="text-[#5A6058] hover:cursor-pointer hover:text-[#2F6B47] text-[18px]"><FontAwesomeIcon icon={faArrowRight} /></p>
                            </div>
                        </div>

                        <div className="w-full flex-1 flex flex-row justify-between items-center border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-4">
                            <div className="flex flex-row justify-center items-center gap-4">
                                <p className="text-[#5A6058] text-[38px]"><FontAwesomeIcon icon={faCircle} /></p>
                                <div className="flex flex-col justify-center items-start">
                                    <p className="font-semibold text-[#1B1F1A] text-[20px]">Practice spanish</p>
                                    <p className="text-[#5A6058] text-[14px] -mt-px">Once a week</p>
                                </div>
                            </div>
                            <div className="flex flex-row justify-center items-center gap-4">
                                <p className="text-[#9A4A14] font-semibold"><FontAwesomeIcon icon={faFire} /> 0 days</p>
                                <p className="text-[#5A6058] hover:cursor-pointer hover:text-[#2F6B47] text-[18px]"><FontAwesomeIcon icon={faArrowRight} /></p>
                            </div>
                        </div>

                        <div className="text-center mt-3">
                            <p className="font-semibold text-[16px] text-[#2F6B47]">Page 1/2</p>
                        </div>

                    </div>
                </div>
                <div className="w-full max-w-100 flex flex-col p-2">
                    <div className="border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] p-5">
                        <p className="font-semibold text-[#1B1F1A] text-[20px]">This week</p>
                        <div className="w-full flex flex-row justify-center items-center gap-2 mt-3 mb-5">
                            <div className="flex flex-col justify-center items-center">
                                <p>M</p>
                                <div className="w-8 h-8 bg-[#2F6B47] rounded-[10px]"></div>
                            </div>
                            <div className="flex flex-col justify-center items-center">
                                <p>T</p>
                                <div className="w-8 h-8 bg-[#C5DCCB] rounded-[10px]"></div>
                            </div>
                            <div className="flex flex-col justify-center items-center">
                                <p>W</p>
                                <div className="w-8 h-8 bg-[#2F6B47] rounded-[10px]"></div>
                            </div>
                            <div className="flex flex-col justify-center items-center">
                                <p>T</p>
                                <div className="w-8 h-8 bg-[#4E8F64] rounded-[10px]"></div>
                            </div>
                            <div className="flex flex-col justify-center items-center">
                                <p>F</p>
                                <div className="w-8 h-8 bg-[#E8EBE4] rounded-[10px]"></div>
                            </div>
                            <div className="flex flex-col justify-center items-center">
                                <p>S</p>
                                <div className="w-8 h-8 bg-[#8DBB9A] rounded-[10px]"></div>
                            </div>
                            <div className="flex flex-col justify-center items-center">
                                <p>S</p>
                                <div className="w-8 h-8 bg-[#C5DCCB] rounded-[10px]"></div>
                            </div>
                        </div>
                        <p className="text-[14px] text-[#5A6058]">Darker = more habits completed that day</p>
                    </div>
                    <div className="w-full flex flex-col justify-center items-center border border-[#DDE0D8] rounded-[10px] bg-[#FFFFFF] mt-3 p-5">
                        <div className="w-full flex flex-row justify-between items-center">
                            <p className="text-[#1B1F1A] text-[16px]">2 of 4 done today</p>
                            <p className="text-[#5A6058] text-[16px]">50%</p>
                        </div>
                        <div className="w-full h-3 bg-[#DDE0D8] rounded-[10px] mt-3">
                            <div className="w-1/2 h-3 bg-[#2F6B47] rounded-[10px]"></div>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col justify-center bg-[#E6F0E9] rounded-[10px] mt-3 p-5">
                        <img src={sprout} alt="Sprout Mascot" className="w-30 h-30 mx-auto" />
                        <div className="w-full flex flex-col justify-center items-center gap-1 mt-5 text-center">
                            <p className="font-semibold text-[15px] text-[#2F6B47]">SPROUT SAYS</p>
                            <p className="font-semibold text-[#1B1F1A] text-[22px]">Halfway there! Two more <br />to go and today's a perfect day.</p>
                            <p className="text-[17px] text-[#2F6B47]">Small steps every day add up.< br />Keep growing!</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}