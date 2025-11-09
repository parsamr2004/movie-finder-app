import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import type { TMDBDetails } from "../pages/DetailsPage";

const useFetchDetails = (endpoint: string) => {
  const [data, setData] = useState<TMDBDetails>(undefined);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(endpoint);
      setData(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading };
};

export default useFetchDetails;