
import { Link, useNavigate } from "react-router-dom";

import Logo from "../../public/logo.png";

const NavBar = () => {
  return (
    <div className="flex justify-between items-center bg-gray-300 px-30 py-4  ">

      
      <div className="">
        <img src={Logo} alt="logo" className="w-[120px]  
        " />
      </div>

    
      <div className="flex items-center gap-10">
        <div className=" flex gap-x-20 pr-70"> <Link
          to="/"
          className="font-bold text-xl text-slate-900 hover:text-blue-500 hover:underline hover:decoration-blue-500"
        >
          Home
        </Link>

          <Link
            to="/about"
            className="font-bold text-xl text-slate-900 hover:text-blue-500 hover:underline hover:decoration-blue-500"
          >
            About Me
          </Link>

          <Link
            to="/workgallery"
            className="font-bold text-xl text-slate-900 hover:text-blue-500 hover:underline hover:decoration-blue-500"
          >
            Work Gallery
          </Link>
        </div>

        <div><Link
          to="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-8"
        >
          Login
        </Link></div>
        

      </div>
    </div>
  );
};

export default NavBar;