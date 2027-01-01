import { Link, useParams } from "react-router-dom";
import useGetOneProduct from "../hooks/useGetOneProduct";
import { useState } from "react";
function ProductDetail() {
  
  const [change, setchange] = useState(1);

  function plus() {
    setchange(change + 1);
  }

  function minus() {
    setchange(change - 1);
    if(change <= 1) {
      setchange(0)
    }
  }

  const route = useParams();
  const { data, loading } = useGetOneProduct(route.id);

  return (
    <>
      {loading == true && (
        <div className="flex justify-center items-center my-10">
          <div className="flex items-center gap-1">
            <div className="border-gray-300 h-8 w-8 rounded-full border-4 border-t-gray-600 animate-spin"></div>
            <h1>Loading...</h1>
          </div>
        </div>
      )}
      {loading == false && (
        <div>
          <div className="bg-gray-100 font-roboto">
            <div className="max-w-[90%] lg:max-w-5xl mx-auto flex items-center gap-2">
              <Link to="/">Home</Link>
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </span>
              <Link to="/products">Product</Link>
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8.25 4.5 7.5 7.5-7.5 7.5"
                  />
                </svg>
              </span>
              <span>{data.title}</span>
            </div>
          </div>
          <div className="mt-10 max-w-[90%] lg:max-w-5xl  mx-auto font-roboto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
              <div className="p-1 border border-gray-300 ">
                <img
                  className="h-fit mx-auto object-cover w-full"
                  src={data.image}
                  alt="bag"
                />
              </div>
              <div className=" p-2">
                <h2 className="text-lg uppercase text-gray-600">
                  {data.category}
                </h2>
                <h1 className="text-3xl ">{data.title}</h1>
                <h1 className="text-2xl mt-2">{data.price}$</h1>

                <div className="flex items-start lg:items-center gap-4 my-8 flex-col lg:flex-row">
                  <div className="text-md border border-gray-300 bg-gray-200 w-32 py-2 text-center flex items-center justify-evenly rounded-md">
                    <button onClick={minus}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h14"
                        />
                      </svg>
                    </button>
                    <span>{change}</span>
                    <button onClick={plus}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="size-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 4.5v15m7.5-7.5h-15"
                        />
                      </svg>
                    </button>
                  </div>
                  <button className="border bg-black px-8 py-2 rounded-md text-white hover:bg-white hover:text-black">
                    Add to cart
                  </button>
                  <button className="bg-amber-300 px-8 py-2 rounded-md hover:bg-amber-500">
                    Pay now
                  </button>
                </div>
                <hr />
                <p className="p-2 mt-4 text-gray-500">{data.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductDetail;
