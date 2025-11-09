import { useSelector } from "react-redux"
import type { RootState } from "../store/store"
import useFetch from "../hooks/use-fetch";
import BannerHome from "../components/BannerHome";
import HorizontalScollCard from "../components/HorizontalScollCard";

const HomePage = () => {
  const trendingData = useSelector((state: RootState) => state.movie.bannerData);
  
  const { data: nowPlayingData } = useFetch('/movie/now_playing');
  const { data: topRatedData } = useFetch('/movie/top_rated');
  const { data: popularTvShowData } = useFetch('/tv/popular');
  const { data: onTheAirShowData } = useFetch('/tv/on_the_air');

  return (
    <div>
      <BannerHome />
      <HorizontalScollCard data={trendingData} heading={"Trending"} trending={true} />
      <HorizontalScollCard data={nowPlayingData} heading={"Now Playing"} media_type={"movie"} />
      <HorizontalScollCard data={topRatedData} heading={"Top Rated Movies"} media_type={"movie"} />
      <HorizontalScollCard data={popularTvShowData} heading={"Popular Tv Show"} media_type={"tv"} />
      <HorizontalScollCard data={onTheAirShowData} heading={"On The Air"} media_type={"tv"} />
    </div>
  )
}

export default HomePage
