import { useEffect, useState } from "react";
import Card from "../component/Card";
import axios from "axios";

function Home() {
  const [data, setdata] = useState([]);
  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get(
          "https://fakestoreapi.com/products?limit=8",
        );
        setdata(res.data);
        console.log(res.data);
      } catch (error) {
        console.log("Error :", error);
      }
    };
    fetchdata();
  }, []);
  return (
    <>
      <div className="font-Roboto">
        <div className="bg-[url('./cover.jpg')] bg-no-repeat bg-cover bg-center flex items-center h-screen px-2 lg:px-10 ">
          <div className="text-sm mb-100 lg:mb-20">
            <h2 className="text-x1 font-bold">New Collection</h2>
            <h1 className="text-4xl lg:text-7xl font-bold mb-2">
              Luxury Without <br />
              Labels
            </h1>
            <p>Explore new in product and best sellers</p>
            <button className="border border-black py-2 px-8 rounded-md mt-4 bg-black text-white hover:bg-gray-700 transition-all duration-200">
              View Collection
            </button>
          </div>
        </div>
      </div>
      <div className="my-20 max-w-[90%] lg:max-w-5xl mx-auto  ">
        <h2 className="text-center text-3xl font-bold">Best sellers</h2>
        <p className="text-center">Explore our best seller product</p>
        <div className="gap-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-4 ">
          {data.map((item) => (
            <Card key={item.id} data={item} />
          ))}
        </div>
        <div className=" mt-10 flex justify-center">
          <button className="border border-black bg-transparent text-black py-1 px-5 rounded-2xl hover:bg-black hover:text-white transition-all duration-300">
            Explore More
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;
