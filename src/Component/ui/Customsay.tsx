
import { FaStar } from "react-icons/fa";

const Customsay = () => {
  return (
    <>
      <div className="  px-6 flex flex-col py-28">
        <div className="flex flex-col text-center">
          <h1 className="font-semibold text-4xl md:text-[40px] text-center">
            What Our Customers Say
          </h1>
          <p className="  text-gray-500 mt-2 ">
            Discover why discerning travelers choose StayVenture for their
            luxury accommodations around the world.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          <div className="bg-white shadow-2xl p-6 rounded-xl mt-18 ">
            <div className="flex gap-3">
              <img src="/public/yek.png" className="w-12 h-12" />
              <div>
                <p className="text-xl">Emma Rodriguez</p>
                <p className="text-gray-500">Barcelona, Spain</p>
              </div>
            </div>
            <div className="flex gap-1 text-[#0558FE] mt-[16px]">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p className="text-gray-500 max-w-90 mt-4 font-light">
              "I've rented cars from various companies, but the experience with
              CarRental was exceptional."
            </p>
          </div>
          <div className="bg-white shadow-2xl p-6 rounded-xl mt-18 ">
            <div className="flex gap-3">
              <img src="/public/do.png" className="w-12 h-12" />
              <div>
                <p className="text-xl">John Smith</p>
                <p className="text-gray-500">New York, USA</p>
              </div>
            </div>
            <div className="flex gap-1 text-[#0558FE] mt-[16px]">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p className="text-gray-500 max-w-90 mt-4 font-light">
              CarRental made my trip so much easier. The car was delivered right
              to my door, and the customer service was fantastic!
            </p>
          </div>
          <div className="bg-white shadow-2xl p-6 rounded-xl mt-18 ">
            <div className="flex gap-3">
              <img src="/public/yek.png" className="w-12 h-12" />
              <div>
                <p className="text-xl">Ava Johnson</p>
                <p className="text-gray-500">Sydney, Australia</p>
              </div>
            </div>
            <div className="flex gap-1 text-[#0558FE] mt-[16px]">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p className="text-gray-500 max-w-90 mt-4 font-light">
              I highly recommend CarRental! Their fleet is amazing, and I always
              feel like I'm getting the best deal with excellent service.
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center text-center space-y-2 max-md:px-4 my-10 mb-40">
        <h1 className="md:text-4xl text-2xl font-semibold">
          Never Miss a Deal!
        </h1>
        <p className="md:text-lg text-gray-500/70 pb-8">
          Subscribe to get the latest offers, new arrivals, and exclusive
          discounts
        </p>
        <form className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12">
          <input
            type="text"
                      className="border border-gray-300 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-500"
                      placeholder="Enter Your Email"
          />
          <button
            type="submit"
            className="md:px-12 px-8 h-full text-white bg-primary hover:bg-primary-dull transition-all cursor-pointer rounded-md rounded-l-none bg-[#0558FE]"
          >
            Subscribe
          </button>
        </form>
      </div>
    </>
  );
};

export default Customsay;
