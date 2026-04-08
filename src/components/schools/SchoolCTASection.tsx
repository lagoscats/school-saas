// src/components/school/CTASection.tsx
import { School } from "@/types/school";

type Props = {
  school: School;
};

const CTASection = ({ school }: Props) => {
  return (
    <section className="py-20 px-6 text-center bg-blue-600 text-white">
      <h2 className="text-3xl font-bold">
        Join {school.name} Today
      </h2>

      <p className="mt-3 text-blue-100">
        Give your child the best educational experience.
      </p>

      <a
        href="#admissions"
        className="inline-block mt-6 bg-white text-blue-600 px-6 py-3 rounded-lg"
      >
        Apply Now
      </a>
    </section>
  );
};

export default CTASection;