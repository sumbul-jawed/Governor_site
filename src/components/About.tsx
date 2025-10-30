import React from 'react';
import Image from 'next/image';

function About() {
  return (
    <section className='relative mt-20'>
      <div className='max-w-[90%] mx-auto'>
        <div>
          <h1 className='text-center text-[#044e83] font-extrabold text-xl sm:text-2xl md:text-3xl xl:text-4xl leading-tight md:leading-snug md:w-[95%] mx-auto'>
            Certified Cloud Applied Generative AI Engineer (GenEng) and Solopreneur Developing Billion-Dollar Valued Developers and Solopreneurs
          </h1>
          <p className='mt-6 mb-8 text-justify text-zinc-800 text-sm sm:text-base md:text-lg sm:tracking-wider tracking-normal'>
            The pace of technological change is accelerating. Big players like Microsoft, Amazon, Google, and OpenAI are winning by providing infrastructure, large AI foundation models, frameworks, 3D Metaverse experiences, and massive distribution networks. Solopreneurs trained in this program will win by automating work typically outsourced to employees, directly connecting to customers by eliminating the middleman, and developing vertical metaverses. This program aims to train a new breed of billion-dollar solopreneurs who will adopt an ultra-lean business model, working independently without the need for employees or teams.
          </p>
        </div>
        <div className='flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0 items-center mt-8 mb-10'>
          <Image src='/image3jpg.jpg' alt='solopreneur' width={480} height={300} className="rounded-lg shadow-2xl shadow-black object-cover w-full md:w-auto h-[300px]" />
          <Image src='/image2.jpg' alt='solopreneur' width={450} height={300} className="rounded-lg shadow-2xl shadow-black object-cover w-full md:w-auto h-[300px]" />
          <Image src='/image1.jpg' alt='solopreneur' width={450} height={300} className="rounded-lg shadow-2xl shadow-black object-cover w-full md:w-auto h-[300px]" />
        </div>
      </div>
    </section>
  );
}

export default About;
