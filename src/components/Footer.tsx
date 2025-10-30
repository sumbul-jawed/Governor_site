import React from 'react';
import Link from 'next/link';
import { FaFacebookF, FaYoutube, FaTwitter, FaInstagram, FaTiktok } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";

function Footer() {
  return (
    <div>
      <footer className='bg-gray-100 py-8 px-6 md:px-20 text-gray-600 mt-5'>
        <div className='container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div>
            <h3 className='text-xl font-bold mb-4 text-black'>Core Courses</h3>
            <ul className='space-y-2 md:space-y-5 text-lg'>
              <Link href="#"><li className='py-1'>Programming Fundamentals</li></Link>
              <Link href="#"><li className='py-1'>Web2 Using NextJS</li></Link>
              <Link href="#"><li className='py-1'>Earn as You Learn</li></Link>
            </ul>
          </div>
          <div>
            <h3 className='text-xl font-bold mb-4 text-gray-800'>Advanced Courses</h3>
            <ul className='space-y-2 md:space-y-6 text-lg'>
              <Link href="#"><li className='py-1'>Web 3 and Metaverse</li></Link>
              <Link href="#"><li className='py-1'>Cloud-Native Computing</li></Link>
              <Link href="#"><li className='py-1'>Artificial Intelligence (AI) and Deep Learning</li></Link>
              <Link href="#"><li className='py-1'>Ambient Computing and IoT</li></Link>
              <Link href="#"><li className='py-1'>Genomics and Bioinformatics</li></Link>
              <Link href="#"><li className='py-1'>Network Programmability and Automation</li></Link>
            </ul>
          </div>
          <div>
            <h3 className='text-xl font-bold mb-6 text-gray-800'>Social Links</h3>
            <div className='flex space-x-4 mb-4'>
              <Link href="https://www.facebook.com/TeamKTessori"><FaFacebookF className='text-white bg-blue-800 w-8 h-8 rounded-full p-2' /></Link>
              <Link href="https://www.youtube.com/@KamranTessorikk"><FaYoutube className='text-white bg-red-600 w-8 h-8 rounded-full p-2' /></Link>
              <Link href="#"><FaTwitter className='text-white bg-blue-600 w-8 h-8 rounded-full p-2' /></Link>
              <Link href="https://www.instagram.com/KamranTessoriPk/"><FaInstagram className='text-white bg-gradient-to-br from-pink-500 to-orange-500 w-8 h-8 rounded-full p-2' /></Link>
              <Link href="https://www.tiktok.com/@KamranTessoriPk"><FaTiktok className='text-white bg-black w-8 h-8 rounded-full p-2' /></Link>
            </div>
            <div>
              <a href="mailto:education@governorsindh.com" target='_blank' className='text-blue-800 underline flex items-center gap-2'>
                <AiOutlineMail className='text-xl' />
                education@governorsindh.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
