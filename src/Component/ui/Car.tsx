import { useEffect, useState } from "react";
import { FaUsers, FaGasPump, FaMapMarkerAlt } from "react-icons/fa";
import { TbAutomaticGearbox } from "react-icons/tb";
import { BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";

interface CarType {
  _id: string;
  owner: string;
  brand: string;
  model: string;
  image: string;
  year: number;
  category: string;
  seating_capacity: number;
  fuel_type: string;
  transmission: string;
  pricePerDay: number;
  location: string;
  description: string;
  isAvaliable: boolean;
}

const Car = () => {
  const [cars, setCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCars = async () => {
      try {
        const res = await fetch(
          "https://carrental-server.greatstack.in/api/user/cars",
        );

        const data = await res.json();

        if (data.success) {
          setCars(data.cars);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getCars();
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center text-lg font-medium">Loading...</div>
    );
  }

  return (
    <section className="py-24 px-5">
      {/* Heading */}

      <div className="flex flex-col items-center mb-14">
        <h1 className="font-semibold text-4xl md:text-[40px]">
          Featured Vehicles
        </h1>

        <p className="text-center text-sm md:text-base text-gray-500 mt-3 max-w-xl">
          Explore our selection of premium vehicles available for your next
          adventure.
        </p>
      </div>

     

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {cars.slice(0, 6).map((car) => (
          <div
            key={car._id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
          >
            

            <div className="relative">
              <img
                src={car.image}
                alt={car.model}
                className="w-full h-56 object-cover"
              />

              <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                Available Now
              </span>

              <div className="absolute bottom-4 right-4 bg-black/90 text-white rounded-lg px-4 py-2">
                <span className="font-bold text-lg">${car.pricePerDay}</span>

                <span className="text-sm"> /day</span>
              </div>
            </div>


            <div className="p-5">
              <h2 className="text-xl font-semibold">
                {car.brand} {car.model}
              </h2>

              <p className="text-gray-500 mt-1">
                {car.category} • {car.year}
              </p>

              <div className="grid grid-cols-2 gap-y-4 mt-6 text-gray-600 text-sm">
                <div className="flex items-center gap-2">
                  <FaUsers />
                  <span>{car.seating_capacity} Seats</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaGasPump />
                  <span>{car.fuel_type}</span>
                </div>

                <div className="flex items-center gap-2">
                  <TbAutomaticGearbox size={18} />
                  <span>{car.transmission}</span>
                </div>

                <div className="flex items-center gap-2">
                  <FaMapMarkerAlt />
                  <span>{car.location}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="w-full justify-center flex">
        <Link to= "/cars">
          <button className="flex items-center justify-center gap-2 px-6 py-2 border border-gray-400 hover:bg-gray-50 rounded-md mt-18 cursor-pointer">
            Explore all cars
            <BsArrowRight />
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Car;
