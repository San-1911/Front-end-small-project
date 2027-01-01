import { Link } from "react-router-dom";
function Card(props) {
  const { data } = props;
  console.log(data)
  return (
    <>
      <Link
        to={`/product/${data.id}`}
        className="shadow-2xl rounded-lg border border-gray-200 group"
       >
        <figure className="p-2 h-40 lg:h-87 flex items-center justify-center overflow-hidden bg-gray-50">
          <img
            src={data.image}
            alt=""
            className="h-full w-full object-contain transition-transform duration-300 ease-in-out group-hover:scale-110 "
          />
        </figure>
        <div className="px-3 py-2">
          <h3 className="line-clamp-1">{data.title}</h3>
          <p>{data.price}$</p>
        </div>
      </Link>
    </>
  );
}

export default Card;
