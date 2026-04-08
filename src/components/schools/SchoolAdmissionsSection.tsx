// src/components/school/AdmissionsSection.tsx
import { School } from "@/types/school";

type Props = {
  school: School;
};

const AdmissionsSection = ({ school }: Props) => {
  return (
    <section id="admissions" className="py-20 px-6 text-center bg-white">
      <h2 className="text-3xl font-bold">
        Apply to {school.name}
      </h2>

      <p className="text-gray-500 mt-3 max-w-xl mx-auto">
        Start your admission process today. Fill the form and we’ll get back to you.
      </p>

      <form className="mt-8 max-w-xl mx-auto grid gap-4">
        <input
          type="text"
          placeholder="Full Name"
          className="border p-3 rounded-lg"
        />

        <input
          type="email"
          placeholder="Email"
          className="border p-3 rounded-lg"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Submit Application
        </button>
      </form>
    </section>
  );
};

export default AdmissionsSection;