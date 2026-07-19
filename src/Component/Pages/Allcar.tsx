import { useEffect, useState } from "react";
import MainLayout from "../layout/MainLayout";
import { IoSearchOutline } from "react-icons/io5";
import { LuSlidersHorizontal } from "react-icons/lu";
import { FaUsers, FaGasPump, FaMapMarkerAlt } from "react-icons/fa";
import { TbAutomaticGearbox } from "react-icons/tb";
import { Link } from "react-router-dom";
interface CarType {
  _id: string;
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
const Allcar = () => {
  const [cars, setCars] = useState<CarType[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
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
  const filteredCars = cars.filter((car) => {
    const value = search.toLowerCase();

    return (
      car.brand.toLowerCase().includes(value) ||
      car.model.toLowerCase().includes(value) ||
      car.category.toLowerCase().includes(value) ||
      car.fuel_type.toLowerCase().includes(value) ||
      car.location.toLowerCase().includes(value)
    );
  });
  if (loading) {
    return (
      <MainLayout>
        <div className="py-40 text-center text-lg font-medium">Loading...</div>
      </MainLayout>
    );
  }
  
    return (
      <>
        <MainLayout>
          <section className="bg-[#f8fafc]">
            <div className="max-w-7xl mx-auto px-5 py-20">
              <div className="text-center">
                <h1 className="text-4xl md:text-5xl font-semibold">
                  Available Cars
                </h1>

                <p className="text-gray-500 mt-4 max-w-xl mx-auto leading-7">
                  Browse our selection of premium vehicles available for your
                  next adventure
                </p>
              </div>

              <div className="mt-10 flex items-center bg-white rounded-full shadow-sm border border-gray-200 px-5 py-3">
                <IoSearchOutline size={22} className="text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by make, model, or features"
                  className="flex-1 px-4 outline-none text-sm"
                />
                <button className="text-gray-500 hover:text-black duration-200 cursor-pointer">
                  <LuSlidersHorizontal size={20} />
                </button>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-5 py-14">
            <p className="text-gray-500 text-sm font-medium mb-8">
              Showing {filteredCars.length} Cars
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCars.slice(0, 7).map((car) => (
                <Link
                  to={`/car/${car._id}`}
                  key={car._id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl duration-300"
                >
                  <div className="relative">
                    <img
                      src={car.image}
                      alt={car.model}
                      className="w-full h-56 object-cover"
                    />

                    <span className="absolute top-4 left-4 bg-[#0B5FFF] text-white text-xs px-3 py-1 rounded-full">
                      Available Now
                    </span>

                    <div className="absolute bottom-4 right-4 bg-black text-white rounded-lg px-4 py-2">
                      <span className="font-semibold">${car.pricePerDay}</span>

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

                    <div className="grid grid-cols-2 gap-y-4 mt-6 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <FaUsers />
                        <span>{car.seating_capacity} Seats</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <FaGasPump />
                        <span>{car.fuel_type}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <TbAutomaticGearbox />
                        <span>{car.transmission}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <FaMapMarkerAlt />
                        <span>{car.location}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </MainLayout>
      </>
    );
  
};

export default Allcar;
