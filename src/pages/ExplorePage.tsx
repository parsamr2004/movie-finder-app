import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Card from "../components/Card";
import type { TMDBDetails } from "./DetailsPage";

function ExplorePage() {
  const params = useParams();
  const [pageNo, setPageNo] = useState(1);
  const [data, setData] = useState<TMDBDetails[]>();
  // const [totalPageNo, setTotalPageNo] = useState(0);

  const fetchData = async () => {
    try {
      const res = await axios.get(`/discover/${params.explore}`, {
        params: {
          page: pageNo,
        },
      });

      setData((prev) => {
        if (prev) return [...prev, ...res.data.results];
        else return [...res.data.results];
      });

      // setTotalPageNo(res.data.total_pages);
    } catch (error) {
      console.error(error);
    }
  };

  const handleScroll = () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
      setPageNo((preve) => preve + 1);
    }
  };

  useEffect(() => {
    fetchData();
  }, [pageNo]);

  useEffect(() => {
    setPageNo(1);
    setData([]);
    fetchData();
  }, [params.explore]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
  });

  return (
    <div className="py-16 bg-linear-to-b from-neutral-950 via-neutral-900 to-black">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex flex-col items-center lg:items-start">
          <h3 className="text-center lg:text-left text-xl lg:text-2xl font-bold text-white tracking-wide relative">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 to-orange-400">
              Popular {params.explore}
            </span>{" "}
            Shows
          </h3>
          <div className="mt-2 h-1 w-20 bg-linear-to-r from-red-500 to-orange-400 rounded-full" />
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,230px)] gap-6 justify-center lg:justify-start">
          {data?.map((exploreData, idx) => (
            <Card
              data={exploreData}
              key={exploreData.id + "exploreSection"}
              media_type={params.explore}
              trending={false}
              index={idx}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExplorePage;
