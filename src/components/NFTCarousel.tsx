import { motion } from 'framer-motion';

const nftImages = [
  { id: 1, color: 'bg-doodle-orange', seed: 'Felix' },
  { id: 2, color: 'bg-gray-200', seed: 'Aneka' },
  { id: 3, color: 'bg-doodle-blue', seed: 'Buddy' },
  { id: 4, color: 'bg-doodle-green', seed: 'Cookie', active: true },
  { id: 5, color: 'bg-red-100', seed: 'Daisy' },
  { id: 6, color: 'bg-blue-100', seed: 'Eric' },
  { id: 7, color: 'bg-purple-100', seed: 'Flora' },
  { id: 8, color: 'bg-yellow-100', seed: 'George' },
];

const NFTCarousel = () => {
  return (
    <div className="w-full overflow-hidden py-12">
      <div className="flex gap-6 px-4 animate-marquee">
        {[...nftImages, ...nftImages].map((nft, index) => (
          <motion.div
            key={`${nft.id}-${index}`}
            className="flex-shrink-0 cursor-pointer"
            animate={{
              y: [0, -30, 0, 30, 0],
              rotate: [0, -5, 0, 5, 0],
              scale: [1, 1.05, 1, 0.95, 1]
            }}
            whileHover={{
              scale: 1.1,
              rotate: 0,
              y: -40,
              zIndex: 10,
              transition: { duration: 0.2 }
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5,
            }}
          >
            <div className={`relative w-48 h-48 md:w-64 md:h-64 ${nft.color} border-4 border-black rounded-lg overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`}>
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${nft.seed}`}
                alt="NFT"
                className="w-full h-full object-cover"
              />
              {nft.active && (
                <div className="absolute bottom-4 right-4 bg-doodle-pink border-2 border-black rounded-full px-4 py-1 flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                   <span className="text-white text-xs font-bold">Buy!</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default NFTCarousel;
