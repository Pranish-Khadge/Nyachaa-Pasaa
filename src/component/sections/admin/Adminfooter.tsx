import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FiPhoneCall } from "react-icons/fi";
import { RiInstagramFill } from "react-icons/ri";
import { AiFillTikTok } from "react-icons/ai";
import { BsYoutube } from "react-icons/bs";
import { SiGmail } from "react-icons/si";
import { logo } from "../../../img";

export default function () {
  return (
    <div className=" bottom-0 left-0 w-full bg-gray-900 text-white flex">
      <div className=" flex-4 flex justify-center">
        <img src={logo} className="w-32 h-32 " />
      </div>
      <div className="social-pages flex-4 flex gap-5 justify-center items-center">
        <FaFacebook size={30} />
        <RiInstagramFill size={30} />
        <AiFillTikTok size={30} />
        <BsYoutube size={30} />
      </div>
      <div className="contact flex-4 flex flex-col gap-5 justify-center">
        <div className="flex gap-5">
          <FiPhoneCall size={20} />:<h3>977-9813654113</h3>
        </div>
        <div className="flex gap-5">
          <SiGmail size={20} />:<h3>khadgepranishofficial@gmail.com</h3>
        </div>
      </div>
    </div>
  );
}
