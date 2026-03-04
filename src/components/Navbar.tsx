import { Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50">
      <div className="bg-white border-2 border-black rounded-full px-8 py-3 flex items-center justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tight drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">Doodles</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold hover:text-doodle-purple transition-colors border-b-2 border-doodle-purple">Home</a>
          <a href="#" className="text-sm font-semibold hover:text-doodle-purple transition-colors">Platform</a>
          <a href="#" className="text-sm font-semibold hover:text-doodle-purple transition-colors">Marketplace</a>
          <a href="#" className="text-sm font-semibold hover:text-doodle-purple transition-colors">Roadmap</a>
          <a href="#" className="text-sm font-semibold hover:text-doodle-purple transition-colors">About Us</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-doodle-yellow border-2 border-black flex items-center justify-center overflow-hidden">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Doodles" alt="user" />
          </div>
          <button className="p-1 border-2 border-black rounded-full bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:translate-x-0.5 active:shadow-none transition-all">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
