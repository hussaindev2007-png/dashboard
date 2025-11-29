



// import { useState } from "react";

// const Stats = () => {
//   const [followers, setFollowers] = useState(0);

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
//       <div className="p-6 bg-white shadow-md rounded-xl text-center">
//         <h3 className="text-lg font-semibold">Users</h3>
//         <p className="text-3xl font-bold">12,430</p>
//       </div>

//       <div className="p-6 bg-white shadow-md rounded-xl text-center">
//         <h3 className="text-lg font-semibold">Followers</h3>
//         <p className="text-3xl font-bold">{followers}</p>

//         <div className="flex justify-center gap-3 mt-4">
//           <button
//             onClick={() => setFollowers(followers + 1)}
//             className="px-4 py-2 bg-green-600 text-white rounded-lg"
//           >
//             +
//           </button>

//           <button
//             onClick={() => setFollowers(followers - 1)}
//             disabled={followers === 0}
//             className="px-4 py-2 bg-red-600 text-white rounded-lg disabled:opacity-40"
//           >
//             -
//           </button>
//         </div>
//       </div>

//       <div className="p-6 bg-white shadow-md rounded-xl text-center">
//         <h3 className="text-lg font-semibold">New Orders</h3>
//         <p className="text-3xl font-bold">320</p>
//       </div>

//       <div className="p-6 bg-white shadow-md rounded-xl text-center">
//         <h3 className="text-lg font-semibold">Growth</h3>
//         <p className="text-3xl font-bold">24%</p>
//       </div>
//     </div>
//   );
// };

// export default Stats;



// import { useState } from "react";

// const Stats = ({ darkMode }) => {
//   const [followers, setFollowers] = useState(0);

//   // Card Styles
//   const cardClass =
//     "p-6 rounded-xl shadow-md text-center transition-colors duration-300";

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
      
//       {/* Users */}
//       <div
//         className={`${cardClass} ${
//           darkMode ? "bg-neutral-800 text-white" : "bg-white text-black"
//         }`}
//       >
//         <h3 className="text-lg font-semibold mb-2">Users</h3>
//         <p className="text-3xl font-bold">12,430</p>
//       </div>

//       {/* Followers */}
//       <div
//         className={`${cardClass} ${
//           darkMode ? "bg-neutral-800 text-white" : "bg-white text-black"
//         }`}
//       >
//         <h3 className="text-lg font-semibold mb-2">Followers</h3>
//         <p className="text-3xl font-bold">{followers}</p>

//         <div className="flex justify-center gap-3 mt-4">
//           <button
//             onClick={() => setFollowers(followers + 1)}
//             className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
//           >
//             +
//           </button>

//           <button
//             onClick={() => setFollowers(followers - 1)}
//             disabled={followers === 0}
//             className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-40 transition-colors"
//           >
//             -
//           </button>
//         </div>
//       </div>

//       {/* New Orders */}
//       <div
//         className={`${cardClass} ${
//           darkMode ? "bg-neutral-800 text-white" : "bg-white text-black"
//         }`}
//       >
//         <h3 className="text-lg font-semibold mb-2">New Orders</h3>
//         <p className="text-3xl font-bold">320</p>
//       </div>

//       {/* Growth */}
//       <div
//         className={`${cardClass} ${
//           darkMode ? "bg-neutral-800 text-white" : "bg-white text-black"
//         }`}
//       >
//         <h3 className="text-lg font-semibold mb-2">Growth</h3>
//         <p className="text-3xl font-bold">24%</p>
//       </div>
//     </div>
//   );
// };

// export default Stats;




import { useState } from "react";
import Sidebar from "./SideBar";
import ThemeToggle from "./Themetoggle";

const Stats = () => {
  const [darkMode, setDarkMode] = useState(false);
  

  const cardClass =
    "p-6 rounded-xl shadow-md text-center transition-colors duration-300";

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar sidebarOpen={true} setSidebarOpen={() => {}} />

      {/* Main Content */}
      <div
        className={
          "flex-1 p-6 transition-all flex flex-col items-center " +
          (darkMode ? "bg-neutral-800 text-white" : "bg-gray-100 text-black")
        }
      >
        {/* Theme Toggle */}
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-6">
          {/* Users */}
          <div
            className={`${cardClass} ${
              darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
            }`}
          >
            <h3 className="text-lg font-semibold mb-2">Users</h3>
            <p className="text-3xl font-bold">12,430</p>
          </div>

          

          <div className={`${cardClass} ${
              darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
            }`}>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Followers</h3>
                  <p className="text-3xl font-bold">3.2M</p>
                </div>
               
              </div>

          {/* New Orders */}
          <div
            className={`${cardClass} ${
              darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
            }`}
          >
            <h3 className="text-lg font-semibold mb-2">New Orders</h3>
            <p className="text-3xl font-bold">320</p>
          </div>

          {/* Growth */}
          <div
            className={`${cardClass} ${
              darkMode ? "bg-neutral-700 text-white" : "bg-white text-black"
            }`}
          >
            <h3 className="text-lg font-semibold mb-2">Growth</h3>
            <p className="text-3xl font-bold">24%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
