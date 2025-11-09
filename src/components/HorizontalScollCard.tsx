import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import Card from "./Card";
import type { TMDBDetails } from "../pages/DetailsPage";

// interface Idata {
//   adult?: boolean;
//   backdrop_path?: string;
//   genre_ids?: number[];
//   id?: number;
//   original_language?: string;
//   original_title: string;
//   overview?: string;
//   popularity?: number;
//   poster_path?: string;
//   release_date?: string;
//   title?: string;
//   video?: boolean;
//   vote_average?: number;
//   vote_count?: number;
// }

interface HorizontalScollCardProps {
  data: TMDBDetails[] | undefined;
  heading: string;
  trending: boolean;
  media_type: string | undefined;
}

const HorizontalScollCard = ({
  data = [],
  heading,
  trending,
  media_type,
}: HorizontalScollCardProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleNext = () => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollLeft += 300;
  };

  const handlePrevious = () => {
    const el = containerRef.current;
    if (!el) return;
    el.scrollLeft -= 300;
  };

  return (
    <div className="container mx-auto px-3 my-10">
      <h2 className="mb-3 text-xl lg:text-2xl font-bold capitalize text-white">
        {heading}
      </h2>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-linear-to-r from-black/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-black/80 to-transparent" />

        <div
          ref={containerRef}
          className={[
            "relative z-10 grid grid-flow-col grid-cols-[repeat(auto-fit,230px)] gap-6",
            "overflow-x-auto scroll-smooth",
            "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
            "pb-3 -mb-3",
          ].join(" ")}
        >
          {data.map((item, index) => (
            <Card
              key={item.id + "heading" + index}
              data={item}
              index={index + 1}
              trending={trending}
              media_type={media_type}
            />
          ))}
        </div>

        <button
          onClick={handlePrevious}
          className="cursor-pointer absolute left-1 top-1/2 -translate-y-1/2 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-black shadow hover:bg-white active:scale-95"
          aria-label="Previous"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={handleNext}
          className="cursor-pointer absolute right-1 top-1/2 -translate-y-1/2 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-black shadow hover:bg-white active:scale-95"
          aria-label="Next"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default HorizontalScollCard;
