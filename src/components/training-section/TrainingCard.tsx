import Image from "next/image";
import { HiLightningBolt } from "react-icons/hi";

type TrainingCardProps = {
  title: string;
  description: string;
  image: string;
  items: string[];
  reverse?: boolean;
};

export default function TrainingCard({
  title,
  description,
  image,
  items,
  reverse = false,
}: TrainingCardProps) {
  return (
    <section
      className={`
        grid 
        lg:grid-cols-2 
        gap-16 
        items-center
        ${reverse ? "lg:[&>*:first-child]:order-2" : ""}
      `}
    >
      <div>
        <h2 className="text-4xl font-semibold tracking-tight mb-5 text-header-text">
          {title}
        </h2>

        <p className="text-custom-text leading-8 mb-8 text-lg">{description}</p>

        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 text-custom-text text-lg"
            >
              <span className="text-primary font-bold"><HiLightningBolt /></span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative h-[340px] md:h-[430px] rounded-[28px] overflow-hidden">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
    </section>
  );
}
