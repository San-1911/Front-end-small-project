import axios from "axios";
import { useEffect, useState } from "react";

const useGetOneProduct = (id) => {
  const [loading, isloading] = useState(true);
  const [data, setdata] = useState([]);
  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get(
          `https://fakestoreapi.com/products/${id}`,
        );
        setdata(res.data);
        console.log(res.data);
      } catch (error) {
        console.log("Error :", error);
      } finally {
        isloading(false);
      }
    };
    fetchdata();
  }, [id]);
  return {
    data,
    loading
  };
};
export default useGetOneProduct;
