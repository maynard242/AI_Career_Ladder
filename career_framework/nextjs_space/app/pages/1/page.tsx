
import Image from 'next/image';

export default function Slide1() {
  return (
    <div className="relative overflow-hidden w-[1920px] h-[1080px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-30">
        <Image 
          src="https://static.abacusaicdn.net/images/3773c20b-0134-4402-916e-0ce966bab55c.jpg"
          alt="Abstract network visualization representing AI and data science"
          fill
          className="object-cover"
          priority
        />
      </div>
      
      {/* Content */}
      <div className="relative flex flex-col items-center justify-center h-full text-center text-white px-16">
        <h1 className="text-7xl font-bold text-white">
          AI Career Framework
        </h1>
        <h2 className="text-4xl text-blue-400 mt-6">
          Data Engineers • Data Scientists • ML Engineers • Gen AI Engineers • AI Researchers • MLOps Engineers
        </h2>
        <h3 className="text-3xl opacity-80 mt-8">
          Government Technology Agency
        </h3>
        <p className="text-2xl opacity-60 mt-4">
          Updated for Generative AI Era | Based on Tech Industry Standards
        </p>
        <p className="text-2xl opacity-80 mt-4">
          Version 2.0 | 2025
        </p>
      </div>
    </div>
  );
}