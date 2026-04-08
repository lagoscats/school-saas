import { School } from "@/types/school";

type Props = {
  school: School;
};

const FeatureSection = ({ school }: Props) => {
  return (
    <section>
      <h2>Why Choose {school.name}?</h2>
    </section>
  );
};

export default FeatureSection;