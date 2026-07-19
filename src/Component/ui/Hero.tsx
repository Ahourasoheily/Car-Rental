import { CiSearch } from "react-icons/ci";

const Hero = () => {
  return (
    <>
      <div className="flex flex-col h-screen items-center gap-14 justify-center p-9 bg-bg-100">
        <h1 className="text-4xl md:text-5xl font-semibold">
          Luxury cars on Rent
        </h1>
        <form
          action=""
          className="flex flex-col p-6 w-full rounded-2xl shadow-2xl gap-8 bg-white"
        >
          <div className="flex flex-col gap-2">
            <select>
              <option value="">Pickup Location</option>
              <option value="New York">New York</option>
              <option value="Los Angeles">Los Angeles</option>
              <option value="Houston">Houston</option>
              <option value="Chicago">Chicago</option>
            </select>
            <p className="px-1 text-sm text-gray-500">Please select location</p>
          </div>
          <div className="flex flex-col gap-2">
            <label>Pick-up Date</label>
            <input
              id="pickup-date"
              min="2026-07-13"
              className="text-sm text-gray-500"
              type="date"
              value=""
            ></input>
          </div>
          <div className="flex flex-col gap-2">
            <label>Return Date</label>
            <input
              id="return-date"
              className="text-sm text-gray-500"
              type="date"
              value=""
            ></input>
          </div>
          <button className="w-[141px] h-[48px] bg-bg-200 rounded-full flex justify-center gap-1 items-center text-white">
                      <CiSearch />
                      <p>Search</p>
          </button>
        </form>
        <img src="/public/car.png" />
      </div>
    </>
  );
};

export default Hero;
