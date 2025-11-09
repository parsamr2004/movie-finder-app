import { Outlet } from "react-router";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileNavigation from "./components/MobileNavigation";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setBannerData, setImageURL } from "./store/movieSlice";
import { useEffect } from "react";

const App = () => {
  const dispatch = useDispatch();

  const fetchTrendingData = async () => {
    try {
      const res = await axios.get("/trending/all/week");
      console.log("")
      dispatch(setBannerData(res.data.results));
      console.log(res.data.results);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchConfiguration = async () => {
    try {
      const res = await axios.get("/configuration");
      console.log("conconfiguration data", res);

      dispatch(setImageURL(res.data.images.secure_base_url + "original"));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTrendingData();
    fetchConfiguration();
  }, [])

  return (
    <main className="pb-14 lg:pb-0">
      <Header />
      <div className="min-h-[90vh]">
        <Outlet />
      </div>
      <Footer />
      <MobileNavigation />
    </main>
  );
};

export default App;
