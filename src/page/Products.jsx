import Card from "../component/Card";
import useGetAllProduct from "../hooks/useGetAllProduct";
function Products() {
  const {data, loading} = useGetAllProduct()
  

  return (
    <div className="my-10 max-w-[90%] lg:max-w-5xl mx-auto">
      <h1 className="text-center text-3xl uppercase">All products</h1>
      {loading == true && <div className="flex justify-center items-center my-10">
        <div className="flex items-center gap-1">
          <div className="border-gray-300 h-8 w-8 rounded-full border-4 border-t-gray-600 animate-spin"></div>
          <h1>Loading...</h1>
        </div>
        </div>}
      {loading == false && (
        <div className="gap-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-8">
          {data.map((item) => (
            <Card key={item.id} data={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
