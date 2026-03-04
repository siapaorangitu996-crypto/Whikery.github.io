import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="pt-40 pb-12 flex flex-col items-center text-center px-4">
      <h1 className="text-6xl md:text-8xl font-black text-doodle-purple mb-6 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] tracking-tight">
        Doodles NFT World
      </h1>
      <p className="max-w-2xl text-sm md:text-base font-medium mb-10 leading-relaxed">
        Doodles Is A Community-Driven Collectibles NFT Project. The Road Map For Doodles Is Collaborative And Will Be Decided By Doodle Holders.
      </p>
      <button className="bg-doodle-pink text-white px-8 py-3 rounded-full border-2 border-black font-bold flex items-center gap-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
        Discover Now
        <div className="bg-white rounded-full p-1 border-2 border-black">
          <ArrowRight className="w-4 h-4 text-black" />
        </div>
      </button>
    </div>
  );
};

export default Hero;
