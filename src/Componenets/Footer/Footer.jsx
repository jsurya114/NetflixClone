import React from "react";
import youtube_icon from '../../assets/youtube_icon.png'
import twitter_icon from '../../assets/twitter_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'

const Footer = () => {
    return (
        <div className="py-8 px-[4%] max-w-[1000px] mx-auto">
            <div className="flex gap-4 sm:gap-5 my-8 sm:my-10">
                <img src={facebook_icon} alt="" className="w-6 sm:w-7 md:w-8 cursor-pointer hover:opacity-80 transition-opacity" />
                <img src={instagram_icon} alt="" className="w-6 sm:w-7 md:w-8 cursor-pointer hover:opacity-80 transition-opacity" />
                <img src={twitter_icon} alt="" className="w-6 sm:w-7 md:w-8 cursor-pointer hover:opacity-80 transition-opacity" />
                <img src={youtube_icon} alt="" className="w-6 sm:w-7 md:w-8 cursor-pointer hover:opacity-80 transition-opacity" />
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8 list-none text-xs sm:text-sm md:text-base">
                <li className="cursor-pointer hover:underline">Audio Description</li>
                <li className="cursor-pointer hover:underline">Help Center</li>
                <li className="cursor-pointer hover:underline">Media Center</li>
                <li className="cursor-pointer hover:underline">Investor Relations</li>
                <li className="cursor-pointer hover:underline">Jobs</li>
                <li className="cursor-pointer hover:underline">Terms of Use</li>
                <li className="cursor-pointer hover:underline">Privacy</li>
                <li className="cursor-pointer hover:underline">Legal Notices</li>
                <li className="cursor-pointer hover:underline">Cookie Preferences</li>
                <li className="cursor-pointer hover:underline">Corporate Informations</li>
                <li className="cursor-pointer hover:underline">Contact Us</li>
            </ul>
            <p className="text-gray-500 text-xs sm:text-sm">© 1997-2025 NetFlix, Inc.</p>
        </div>
    )
}

export default Footer