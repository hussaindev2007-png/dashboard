// import React, { useState } from "react";
// import Sidebar from "./comp/SideBar.jsx";
// import Topbar from "./comp/topbar.jsx";
// import FollowerCard from "./comp/follower.jsx";
// import Hobe from "./comp/hobies.jsx";
// import Them from "./comp/Themetoggle.jsx";

// import "./index.css";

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

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;




import Home from './pages/home'
import { Route, Routes } from 'react-router-dom'
import Profile from './comp/profile'
import ChartSection from './comp/Chart'
import TableSection from './comp/Table'
import Stats from './comp/Stats'
// import NotFound from './componentes/Notfound'


const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/Chart' element={<ChartSection/>}/>
        <Route path='/table' element={<TableSection/>}/>
        <Route path='/stats' element={<Stats/>}/>
        

        {/* <Route path='*' element={<NotFound/>}/> */}

      </Routes>
      {/* <Home/> */}
    </div>
  )
}

export default App



