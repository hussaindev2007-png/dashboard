
import { useState } from "react";

const FollowerCard = () => {
  const [isFollowing, setIsFollowing] = useState(false);

  return (
    <div className="w-80 bg-white shadow-lg rounded-xl overflow-hidden mt-6">
      <div className="h-24 bg-neutral-300"></div>

       

      <div className="p-6 text-center relative bg-white rounded-2xl shadow-lg">

  <img
    src="https://res.cloudinary.com/saylani-welfare/image/upload/v1762073154/SMIT/Students/4240166173265.jpg"
    alt="Profile"
    className="w-24 h-24 rounded-full mx-auto absolute -top-12 left-1/2 transform -translate-x-1/2 border-4 border-white shadow-lg"
  />

  
  <div className="mt-16">
    <h2 className="text-2xl font-bold">Hussain Ali</h2>
    <p className="text-gray-600">Frontend Developer</p>
    <p className="text-gray-500">Hussaindev2007@gmail.com</p>

      <button
          onClick={() => setIsFollowing(!isFollowing)}
          className={`mt-4 px-6 py-2 rounded-lg text-white ${
            isFollowing ? "bg-green-600" : "bg-blue-600"
          }`}
          
        > {isFollowing ? "Following" : "Follow"}</button>
 <div className="flex justify-around mt-6 text-sm">
 <div>
  
        <strong>3.2M</strong>
            <p>Followers</p>
 </div>

 <div>

             <strong>300k</strong>
            <p>Following</p>
 </div>
 </div>
</div>
</div>
 </div>
  );
};

export default FollowerCard;
