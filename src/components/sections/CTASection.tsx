import { School } from "@/types/school";

type Props = {
  school: School;
};

const CTASection = ({ school }: Props) => {
  return (
    <section>
      <h2>Join {school.name} Today</h2>
    </section>
  );
};

export default CTASection;