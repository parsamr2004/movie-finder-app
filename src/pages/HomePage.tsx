import { useSelector } from "react-redux"
import type { RootState } from "../store/store"
import useFetch from "../hooks/use-fetch";
import BannerHome from "../components/BannerHome";
import HorizontalScollCard from "../components/HorizontalScollCard";

const HomePage = () => {
  const trendingData = useSelector((state: RootState) => state.movie.bannerData);
  
  const { data: nowPlayingData } = useFetch('/movie/now_playing');
  console.log("nowPlayingData", nowPlayingData);

  const { data: topRatedData } = useFetch('/movie/top_rated');
  console.log("topRatedData", topRatedData);

  const { data: popularTvShowData } = useFetch('/tv/popular');
  console.log("popularTvShowData", popularTvShowData);

  const { data: onTheAirShowData } = useFetch('/tv/on_the_air');
  console.log("onTheAirShowData", onTheAirShowData);

  return (
    <div>
      <BannerHome />
      <HorizontalScollCard data={trendingData} heading={"Trending"} media_type={"tv"} trending={true} />
      <HorizontalScollCard data={nowPlayingData} heading={"Now Playing"} media_type={"movie"} trending={false} />
      <HorizontalScollCard data={topRatedData} heading={"Top Rated Movies"} media_type={"movie"} trending={false} />
      <HorizontalScollCard data={popularTvShowData} heading={"Popular Tv Show"} media_type={"tv"} trending={false} />
      <HorizontalScollCard data={onTheAirShowData} heading={"On The Air"} media_type={"tv"} trending={false} />
    </div>
  )
}

export default HomePage
