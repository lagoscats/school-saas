// src/layouts/SchoolLayout.tsx
import Navbar from "@/components/school/Navbar";
import { School } from "@/types/school";

const SchoolLayout = ({ school, children }) => {
  return (
    <>
      <Navbar school={school} />
      {children}
    </>
  );
};

export default SchoolLayout;