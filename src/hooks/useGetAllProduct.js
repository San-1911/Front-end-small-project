import { useState, useEffect } from "react";
import axios from "axios";
const useGetAllProduct = () => {
    const [data, setData] = useState([]);
  const [loading, isloading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");

        setData(res.data);
      } catch (error) {
        console.log("Error:", error);
      } finally {
        isloading(false);
      }
    };

    fetchData();
  }, []);
    return {
        data,
        loading
    }
}
export default useGetAllProduct