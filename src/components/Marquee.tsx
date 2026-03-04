const Marquee = () => {
  return (
    <div className="bg-doodle-yellow border-y-4 border-black py-2 overflow-hidden whitespace-nowrap">
      <div className="flex animate-marquee-text">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="text-sm font-bold mx-4 flex items-center gap-4">
            Doodles Is Collaborative And Will Be Decided By Doodle Holders. <span className="w-2 h-2 rounded-full bg-black" />
            Doodles Is A Community-Driven Collectibles NFT Project. <span className="w-2 h-2 rounded-full bg-black" />
          </span>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee-text {
          0% { transform: translateX(0); }
          100% { transform: translateX(-20%); }
        }
        .animate-marquee-text {
          display: flex;
          animation: marquee-text 20s linear infinite;
        }
      `}} />
    </div>
  );
};

export default Marquee;
