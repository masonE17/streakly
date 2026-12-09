import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import logo from "../assets/StreaklyTransparent.png";

export default function Footer() {
    const gitHubLink = "https://github.com/masonE17/streakly";

    return (
        <div className="mt-auto bg-white py-3 border-t border-[#DDE0D8]">
            <div className="w-full max-w-280 mx-auto p-1">
                <div className="flex flex-row justify-between items-center">
                    <div className="flex flex-row justify-center items-center gap-1">
                        <img src={ logo } alt="Streakly Logo" className="w-10 h-10" />
                        <p className="text-[#1B1F1A] font-semibold text-[20px]">Streakly</p>
                        <p className="text-[#5A6058] text-[14px] ml-1.25">• Small steps, every day.</p>
                    </div>
                    <div className="flex flex-row justify-center items-center gap-5">
                        <p className="text-[#5A6058] text-[14px]">@2026 Streakly</p>
                        <a href={ gitHubLink } className="text-[#5A6058] text-[14px] hover:cursor-pointer hover:text-[#2F6B47]"><FontAwesomeIcon icon={faGithub} /> GitHub</a>
                        <p className="text-[#5A6058] text-[14px] hover:cursor-pointer hover:text-[#2F6B47]">Send feedback</p>
                    </div>
                </div>
            </div>
        </div>
    )
}