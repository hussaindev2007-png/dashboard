
function Hobbies() {
  const hobbies = ["Coding", "Watching Movies", "Cricket","Traveling"];

  return (
    <div className="p-6  rounded-xl shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4">My Hobbies</h2>

      <div className="flex flex-col gap-2">
        {hobbies.map((hobby, index) => (
          <p key={index} className=" px-3 py-2 rounded-lg">
            {hobby}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Hobbies;
