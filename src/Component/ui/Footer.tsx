import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
          <div>
            <h2 className="text-3xl font-bold text-[#2563EB]">
              Car<span className="text-black">Rental</span>
            </h2>

            <p className="mt-5 text-gray-500 leading-7 text-sm">
              Premium car rental service with a wide selection of luxury and
              everyday vehicles for all your driving needs.
            </p>

            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#2563EB] hover:text-white duration-300"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#2563EB] hover:text-white duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#2563EB] hover:text-white duration-300"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-[#2563EB] hover:text-white duration-300"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

         
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>

            <ul className="space-y-3 text-gray-500">
              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Browse Cars
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  List Your Car
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  About Us
                </a>
              </li>
            </ul>
          </div>

      
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>

            <ul className="space-y-3 text-gray-500">
              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Help Center
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Terms of Service
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Privacy Policy
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#2563EB]">
                  Insurance
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>

            <ul className="space-y-3 text-gray-500">
              <li>1234 Luxury Drive</li>
              <li>San Francisco, CA 94107</li>
              <li>+1 (234) 567-890</li>
              <li>info@example.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-gray-500 text-sm">
            © 2026 Brand. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-[#2563EB]">
              Privacy
            </a>

            <a href="#" className="hover:text-[#2563EB]">
              Terms
            </a>

            <a href="#" className="hover:text-[#2563EB]">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
