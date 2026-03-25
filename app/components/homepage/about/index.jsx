// @flow strict

import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";

function AboutSection() {
  return (
    <div id="about" className="my-12 lg:my-16 relative">
      <div className="hidden lg:flex flex-col items-center absolute top-16 -right-8">
        <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md">
          ABOUT ME
        </span>
        <span className="h-36 w-[2px] bg-[#1a1443]"></span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <p className="font-medium mb-5 text-[#16f2b3] text-xl uppercase">
            Who I am?
          </p>

          <p className="text-gray-200 text-sm lg:text-lg leading-8">
            {personalData.description}
          </p>
        </div>

        <div className="flex justify-center order-1 lg:order-2">
          <div className="relative group">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-pink-500 via-violet-500 to-cyan-400 opacity-70 blur-md transition-all duration-500 group-hover:opacity-100"></div>

            <div className="relative overflow-hidden rounded-3xl border border-[#2a2f4c] bg-[#11152c] p-2">
              <Image
                src={personalData.profile}
                width={340}
                height={400}
                alt="Omar Nady"
                className="rounded-2xl object-cover w-[280px] h-[340px] lg:w-[320px] lg:h-[390px] transition-all duration-500 group-hover:scale-[1.03]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutSection;