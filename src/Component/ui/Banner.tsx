const Banner = () => {
  return (
    <>
      <div className="w-full p-4">
        <div className="w-full px-8 py-8 flex flex-col bg-gradient-to-r from-[#0558FE] to-[#A9CFFF] rounded-[16px]">
          <div className="text-white">
            <h2 className="text-3xl font-medium">Do You Own a Luxury Car?</h2>
            <p className="mt-2">
              Monetize your vehicle effortlessly by listing it on CarRental.
            </p>
            <p className="max-w-130">
              We take care of insurance, driver verification and secure payments
              — so you can earn passive income, stress-free.
            </p>
            <button className="px-6 py-2 text-[#0558FE] bg-white hover:bg-slate-100 transition-all text-primary rounded-lg text-sm mt-4 cursor-pointer">
              List your car
            </button>
                  </div>
                  <img src="/public/baner.png" alt="" className="mt-10" />
        </div>
      </div>
    </>
  );
};

export default Banner;
