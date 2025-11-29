

import { Link } from "react-router-dom";

const Topbar = () => {

  return (
    <div className="flex justify-between items-center bg-neutral-900 text-white px-6 py-4 shadow-md">
       
       

      <input
        type="text"
        className="bg-neutral-800 px-4 py-2 rounded-lg w-64 outline-none"
        placeholder="Search..."
      />

      <div className="flex items-center gap-4">
        <span className="text-xl cursor-pointer">🔔</span>
        <span className="text-xl cursor-pointer">⚙️</span>
        <Link to="/profile">
        
         <div className="bg-gray-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold cursor-pointer">
          H
        </div>
        </Link>
      </div>
    </div>
  );
};

export default Topbar;
