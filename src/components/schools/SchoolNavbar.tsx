// src/components/school/Navbar.tsx
import { Link } from "react-router-dom";
import { School } from "@/types/school";

type Props = {
  school: School;
};

const Navbar = ({ school }: Props) => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 shadow-sm bg-white sticky top-0 z-50">
      
      {/* Logo + Name */}
      <div className="flex items-center gap-3">
        {school.logo_url && (
          <img
            src={school.logo_url}
            alt={school.name}
            className="w-10 h-10 object-cover rounded-full"
          />
        )}
        <h1 className="font-bold text-lg">{school.name}</h1>
      </div>

      {/* Links */}
      <div className="hidden md:flex gap-6 text-sm font-medium">
        <a href="#home" className="hover:text-blue-600">Home</a>
        <a href="#admissions" className="hover:text-blue-600">Admissions</a>
        <a href="#features" className="hover:text-blue-600">Why Us</a>
        <a href="#contact" className="hover:text-blue-600">Contact</a>
      </div>

      {/* CTA */}
      <Link
        to={`/admissions/${school.slug}`}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
      >
        Apply Now
      </Link>
    </nav>
  );
};

export default Navbar;