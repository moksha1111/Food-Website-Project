import { Minus, Plus, Trash } from "lucide-react";
import { useCartStore } from "../../stores/useCartStore";
import { Link } from "react-router-dom";

const CartItem = ({ item }) => {
  const { deleteAllFromCart, updateQuantity } = useCartStore();
  console.log(item);

  return (
    <div className="rounded-lg border p-4 shadow-sm border-gray-700 bg-[rgb(30_33_38)] md:p-6">
      <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">
        <Link to={"/product/" + item._id}>
          <div className="shrink-0 md:order-1 w-[200px] h-[150px]">
            <img
              className="w-full h-full rounded object-cover"
              src={item.image}
            />
          </div>
        </Link>
        <label className="sr-only">Choose quantity:</label>

        <div className="flex items-center justify-between md:order-3 md:justify-end">
          <div className="flex items-center gap-2">
            <button
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border
							 border-gray-600 bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-2
							  focus:ring-red-500"
              onClick={() => updateQuantity(item._id, item.quantity - 1)}
            >
              <Minus className="text-gray-300" />
            </button>
            <p>{item.quantity}</p>
            <button
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border
							 border-gray-600 bg-gray-700 hover:bg-gray-600 focus:outline-none 
						focus:ring-2 focus:ring-red-500"
              onClick={() => updateQuantity(item._id, item.quantity + 1)}
            >
              <Plus className="text-gray-300" />
            </button>
          </div>

          <div className="text-end md:order-4 md:w-32">
            <p className="text-base font-bold text-red-300">${item.price}</p>
          </div>
        </div>

        <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
          <p className="text-base font-medium text-white">
            <Link to={"/product/" + item._id}>
              <span className="hover:underline hover:text-red-400">
                {item.name}
              </span>
            </Link>
          </p>
          <p className="text-sm text-gray-400">{item.description}</p>

          <div className="flex items-center gap-4">
            <button
              className="inline-flex items-center text-sm font-medium text-red-400
							 hover:text-red-300 hover:underline"
              onClick={() => deleteAllFromCart(item._id)}
            >
              <Trash />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CartItem;
