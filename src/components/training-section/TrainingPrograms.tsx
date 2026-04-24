import TrainingCard from "./TrainingCard";
import { trainingPrograms } from "./trainingData";

export default function TrainingPrograms() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-28">
        {trainingPrograms.map((program) => (
          <TrainingCard key={program.title} {...program} />
        ))}
      </div>
    </section>
  );
}
