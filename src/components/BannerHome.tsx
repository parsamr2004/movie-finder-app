import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

const BannerHome = () => {
  const bannerData = useSelector((state: RootState) => state.movie.bannerData);
  const imageURL = useSelector((state: RootState) => state.movie.imageURL);
  const [currentImage, setCurrentImage] = useState(0);

  const handleNext = () => {
    if (currentImage < bannerData.length - 1) setCurrentImage((p) => p + 1);
  };

  const handlePrevious = () => {
    if (currentImage > 0) setCurrentImage((p) => p - 1);
  };

  useEffect(() => {
    if (!bannerData.length) return;
    const interval = setInterval(() => {
      setCurrentImage((p) => (p < bannerData.length - 1 ? p + 1 : 0));
    }, 5000);
    return () => clearInterval(interval);
  }, [bannerData.length]);

  return (
    <section className="w-full h-full">
      <div className="relative overflow-hidden">
        <div
          className="flex h-[450px] lg:h-[calc(100vh-4rem)] transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: `translateX(-${currentImage * 100}%)` }}
        >
          {bannerData.map((data, index) => (
            <div
              key={data.id + "bannerHome" + index}
              className="relative w-full shrink-0"
            >
              <img
                src={imageURL + data.backdrop_path}
                alt={data?.title || data?.name || "banner"}
                className="absolute inset-0 h-full w-full object-cover select-none pointer-events-none"
                draggable={false}
                loading={index === currentImage ? "eager" : "lazy"}
              />

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/60 via-transparent to-transparent" />

              <div className="absolute inset-x-0 bottom-0 z-10">
                <div className="container mx-auto px-3 pb-6">
                  <div className="max-w-xl">
                    <h2 className="font-bold text-2xl lg:text-4xl text-white drop-shadow">
                      {data?.title || data?.name}
                    </h2>
                    <p className="mt-2 text-neutral-200/90 line-clamp-3">
                      {data.overview}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-sm text-neutral-200">
                      <span className="font-medium">
                        Rating: {Number(data.vote_average).toFixed(1)}+
                      </span>
                      <span className="opacity-50">|</span>
                      <span>Views: {Number(data.popularity).toFixed(0)}</span>
                    </div>
                    <Link to={`/${data.media_type}/${data.id}`}>
                      <button className="mt-5 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-sm font-semibold text-black shadow transition hover:scale-105 hover:bg-linear-to-l from-red-700 to-orange-500 hover:text-white">
                        Play Now
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute inset-y-0 left-0 right-0 hidden lg:flex items-center justify-between px-4 pointer-events-none">
          <button
            onClick={handlePrevious}
            className="cursor-pointer grid place-items-center h-10 w-10 rounded-full bg-white/90 text-black shadow hover:bg-white active:scale-95 pointer-events-auto"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            className="cursor-pointer grid place-items-center h-10 w-10 rounded-full bg-white/90 text-black shadow hover:bg-white active:scale-95 pointer-events-auto"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="absolute bottom-3 inset-x-0 hidden md:block">
          <div className="container mx-auto">
            <div className="mx-auto flex w-max items-center gap-2 rounded-full bg-black/40 px-3 py-1 backdrop-blur">
              {bannerData.map((_, i) => (
                <span
                  key={"dot" + i}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentImage ? "w-6 bg-white" : "w-2 bg-white/50"
                  }`}
                  aria-current={i === currentImage ? "true" : "false"}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerHome;



