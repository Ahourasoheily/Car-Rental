import { useState } from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <section className="flex justify-between px-5 py-5 border-b border-gray-300 bg-bg-100">
        <img src="/one.svg" alt="" />

        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <IoClose className="text-4xl cursor-pointer" />
          ) : (
            <HiOutlineMenuAlt3 className="text-4xl cursor-pointer" />
          )}
        </button>
      </section>

      
      <div
        className={`fixed top-0 right-0 h-screen w-full bg-white shadow-xl duration-300 z-50 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="border-b p-5 flex justify-between items-center">
          <img src="/one.svg" alt="" className="w-36" />

          <IoClose
            className="text-3xl cursor-pointer text-gray-600"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        <ul className="flex flex-col gap-5 text-[16px] text-gray-700 p-6">
          <li>
            <a href="/">Home</a>
          </li>

          <li>
            <a href="/cars">Cars</a>
          </li>

          <li>
            <a href="/booking">My Bookings</a>
          </li>

          <li>
            <a href="/listcars">List Cars</a>
          </li>
        </ul>

        <div className="px-6 mt-5">
          <button
            onClick={() => setLoginOpen(true)}
            className="bg-blue-600 text-white w-[103px] h-[40px] rounded-xl"
          >
            Login
          </button>
        </div>
      </div>

  
      {loginOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[60]">
          <div className="bg-white w-[360px] rounded-xl p-8 shadow-xl relative">
            <IoClose
              className="absolute top-4 right-4 text-2xl cursor-pointer"
              onClick={() => setLoginOpen(false)}
            />

            <h2 className="text-3xl font-semibold text-center mb-8">
              <span className="text-blue-600">User</span> Login
            </h2>

            <div className="space-y-4">
              <div>
                <label>Email</label>
                <input
                  type="email"
                  placeholder="type here"
                  className="w-full border rounded-md p-2 mt-1"
                />
              </div>

              <div>
                <label>Password</label>
                <input
                  type="password"
                  placeholder="type here"
                  className="w-full border rounded-md p-2 mt-1"
                />
              </div>

              <p className="text-sm">
                Create an account?
                <span className="text-blue-600 cursor-pointer ml-1">
                  click here
                </span>
              </p>

              <button className="w-full bg-blue-600 text-white py-3 rounded-md">
                Login
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
