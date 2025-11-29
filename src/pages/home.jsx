// import React, { useState } from "react";
// import Sidebar from "../comp/SideBar";
// import Topbar from "../comp/topbar";
// import FollowerCard from "../comp/follower";
// import Hobe from "../comp/hobies";
// import Them from "../comp/Themetoggle";

// import Table from "../comp/Table"
// import State from "../comp/Stats"
// import Chart  from "../comp/Chart"



// const App = () => {
//   const [dark, setDark] = useState(false);

//   return (
//     <div
//       className={
//         dark
//           ? "bg-neutral-900 text-white min-h-screen"
//           : "bg-gray-100 text-black min-h-screen"
//       }
//     >
//       <div className="flex">
//         {/* Sidebar */}
//         <Sidebar />

//         {/* Right Content Area */}
//         <div className="flex-1">

//           {/* Topbar + Theme Toggle */}
//           <div className="flex justify-between items-center p-4">
//             <Topbar />
//             <Them darkMode={dark} setDarkMode={setDark} />
//           </div>

//           {/* Main Content */}
//           <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

//             <Hobe />
//             <FollowerCard />

//             <Chart/>
//             <Table/>
//             <State/>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;




import React, { useState } from "react";
import Sidebar from "../comp/SideBar";
import Topbar from "../comp/topbar";
import FollowerCard from "../comp/follower";
import Hobe from "../comp/hobies";
import Them from "../comp/Themetoggle";

import Table from "../comp/Table";
import State from "../comp/Stats";
import Chart from "../comp/Chart";

const App = () => {
  const [dark, setDark] = useState(false);

  return (
    <div
      className={
        dark
          ? "bg-neutral-900 text-white min-h-screen transition-colors duration-300"
          : "bg-gray-100 text-black min-h-screen transition-colors duration-300"
      }
    >
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <Sidebar />

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col">

          {/* Topbar + Theme Toggle */}
          <div className="flex justify-between items-center p-4 border-b border-gray-300 dark:border-gray-700">
            <Topbar />
            <Them darkMode={dark} setDarkMode={setDark} />
          </div>

          {/* Main Content */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            <Hobe darkMode={dark} />
            <FollowerCard darkMode={dark} />


          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
