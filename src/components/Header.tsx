"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "../../public/logo.png";
import { IoIosArrowDown, IoIosMenu, IoIosClose } from "react-icons/io";
import { compulsoryData } from "./data/main/compulsory";
import { tracks } from "./data/main/tracks";

const navLinks = [
  { title: "home", link: "/", id: "1" },
  { title: "apply", link: "/", id: "2" },
  { title: "jobs", link: "/Jobs", id: "3" },
  { title: "result", link: "/Result", id: "4" },
];

function Header() {
  const [open, setOpen] = useState(false); // For mobile menu
  const [showMenu, setShowMenu] = useState(false); // For courses dropdown

  return (
    <div className="sticky top-0 z-30 w-full bg-[#044e83] backdrop-blur-3xl print:hidden">
      <div className="m-auto flex h-16 w-[95%] items-center justify-between md:h-20 lg:w-[90%] xl:w-[1300px]">
        {/* Logo */}
        <Link href="/">
          <Image
            src={Logo}
            alt="logo"
            width={90}
            className="mt-14 w-[70px] sm:mt-20 sm:w-[80px] md:w-[90px]"
          />
        </Link>

        {/* Headings */}
        <h1 className="text_shadow hidden text-[15px] font-extrabold text-[#b9d8f3] lg:block xl-lg:text-xl xl:text-2xl">
          Tuition Free Education Program on Latest Technologies
        </h1>
        <h1 className="text_shadow text-[1.125rem] font-extrabold text-[#b9d8f3] lg:hidden">
          Tuition Free Program
        </h1>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-5 text-[#FAF9F6] sm:flex lg:gap-10">
          {navLinks.map((item) => (
            <Link href={item.link} key={item.id}>
              <div className="capitalize">{item.title}</div>
            </Link>
          ))}

          {/* Courses Dropdown */}
          <div
            className="relative cursor-pointer"
            onClick={() => setShowMenu(!showMenu)}
          >
            <div className="flex items-center capitalize">
              Courses <IoIosArrowDown className="pl-2 size-5" />
            </div>
            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg bg-white text-black">
                <div className="box_shadow bg-zinc-50 p-7 h-[300px] sm:h-auto overflow-y-auto">
                  <h1 className="text-left text-lg font-bold text-black pb-3">
                    Core Courses
                  </h1>
                  {compulsoryData.map((val) => (
                    <Link href={`/compulsory/${val.id}`} key={val.id}>
                      <div className="py-1 px-2 text-sm text-black hover:text-[#044e83]">
                        {val.text}
                      </div>
                    </Link>
                  ))}
                  <h1 className="mt-5 text-left text-lg font-bold text-black border-t border-zinc-300 pt-5 pb-3">
                    Advance Courses
                  </h1>
                  {tracks.map((val) => (
                    <Link href={`/tracks/${val.id}`} key={val.id}>
                      <div className="py-1 px-2 text-sm text-black hover:text-[#044e83]">
                        {val.name}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div
          className="sm:hidden text-[#FAF9F6] cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
        >
          {open ? <IoIosClose size={30} /> : <IoIosMenu size={30} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="sm:hidden bg-[#044e83] text-[#FAF9F6] flex flex-col gap-4 p-5">
          {navLinks.map((item) => (
            <Link href={item.link} key={item.id}>
              <div className="capitalize">{item.title}</div>
            </Link>
          ))}
          <div className="relative">
            <div
              className="flex items-center capitalize"
              onClick={() => setShowMenu(!showMenu)}
            >
              Courses <IoIosArrowDown className="pl-2 size-5" />
            </div>
            {showMenu && (
              <div className="mt-2 rounded-lg bg-white text-black">
                <div className="box_shadow bg-zinc-50 p-4 h-[200px] overflow-y-auto">
                  <h1 className="text-left text-lg font-bold text-black pb-3">
                    Core Courses
                  </h1>
                  {compulsoryData.map((val) => (
                    <Link href={`/compulsory/${val.id}`} key={val.id}>
                      <div className="py-1 px-2 text-sm text-black hover:text-[#044e83]">
                        {val.text}
                      </div>
                    </Link>
                  ))}
                  <h1 className="mt-5 text-left text-lg font-bold text-black border-t border-zinc-300 pt-5 pb-3">
                    Advance Courses
                  </h1>
                  {tracks.map((val) => (
                    <Link href={`/tracks/${val.id}`} key={val.id}>
                      <div className="py-1 px-2 text-sm text-black hover:text-[#044e83]">
                        {val.name}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
