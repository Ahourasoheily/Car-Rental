import MainLayout from "../layout/MainLayout";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaStar,
  FaUsers,
  FaGasPump,
    
    FaMapMarkerAlt,


} from "react-icons/fa";
import { TbAutomaticGearbox } from "react-icons/tb";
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

const CarDetail = () => {
  const { id } = useParams();

  const [car, setCar] = useState<CarType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCar = async () => {
      try {
        const res = await fetch(
          "https://carrental-server.greatstack.in/api/user/cars",
        );

        const data = await res.json();

        if (data.success) {
          const selectedCar = data.cars.find(
            (item: CarType) => item._id === id,
          );

          setCar(selectedCar || null);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getCar();
  }, [id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="py-40 text-center text-xl font-medium">Loading...</div>
      </MainLayout>
    );
  }

  if (!car) {
    return (
      <MainLayout>
        <div className="py-40 text-center text-xl font-medium">
          Car not found
        </div>
      </MainLayout>
    );
  }

return (
  <MainLayout>
    <section className="bg-[#F8FAFC] min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-5">
        <Link
          to="/cars"
          className="flex items-center gap-2 text-gray-500 hover:text-[#0558fe] mb-8"
        >
          <FaArrowLeft />
          Back to all cars
        </Link>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200">
          <img
            src={car.image}
            alt={car.model}
            className="w-full h-[500px] object-cover"
          />
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-bold">
              {car.brand} {car.model}
            </h1>
          </div>

          <p className="text-gray-500 mt-2 text-lg">
            {car.category} • {car.year}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 mt-8">
          <div className="bg-[#f1f5f9] rounded-2xl p-6 flex flex-col justify-center items-center ">
            <FaUsers className="text-gray-500 text-2xl mb-3" />

            <h3 className="font-semibold text-lg">
              {car.seating_capacity} Seats
            </h3>
          </div>

          <div className="bg-[#f1f5f9] rounded-2xl p-6 flex flex-col justify-center items-center ">
            <FaGasPump className="text-gray-500 text-2xl mb-3" />

            <h3 className="font-semibold text-lg">{car.fuel_type}</h3>
          </div>

          <div className="bg-[#f1f5f9] rounded-2xl p-6 flex flex-col justify-center items-center ">
            <TbAutomaticGearbox className="text-gray-500 text-2xl mb-3" />

            <h3 className="font-semibold text-lg">{car.transmission}</h3>
          </div>

          <div className="bg-[#f1f5f9] rounded-2xl p-6 flex flex-col justify-center items-center">
            <FaMapMarkerAlt className="text-gray-500 text-2xl mb-3" />

            <h3 className="font-semibold text-lg">{car.location}</h3>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold">Description</h2>

          <p className="text-gray-500 mt-4 leading-8">{car.description}</p>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold">Features</h2>

          <ul className="mt-5 space-y-3 text-gray-600">
            <li className="flex">
              {" "}
              <span className="text-blue-600">✓</span>360 Camera
            </li>
            <li className="flex">
              <span className="text-blue-600">✓</span> Bluetooth
            </li>
            <li className="flex">
              <span className="text-blue-600">✓</span> GPS Navigation
            </li>
            <li className="flex">
              <span className="text-blue-600">✓</span> Heated Seats
            </li>
            <li className="flex">
              <span className="text-blue-600">✓</span> Rear View Mirror
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-3xl shadow-sm  p-8 mt-12">
          <div className="flex justify-between items-end gap-2 mb-8">
            <h2 className="text-2xl font-bold text-[#1e2939] ">
              ${car.pricePerDay}
            </h2>

            <span className="text-[#99a1af] mb-2">per day</span>
          </div>
          <hr className="m-[24px] text-gray-500" />
          <label className="text-gray-500 ">Pickup Date</label>
          <input
            type="date"
            className="w-full border border-gray-400 rounded-xl p-4 mb-4"
          />
          <label className="text-gray-500 ">return Date</label>
          <input
            type="date"
            className="w-full border border-gray-400 rounded-xl p-4 mb-6"
          />

          <button className="w-full bg-[#0558fe] hover:bg-blue-700 text-white rounded-xl py-4 font-semibold transition">
            Book Now
          </button>
        </div>
      </div>
    </section>
  </MainLayout>
);
};

export default CarDetail;
