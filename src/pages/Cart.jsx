import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "../components/Header";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import {
  addQuantity,
  emptyCart,
  removeItem,
  subQuantity,
} from "../redux/CartSlice";
import { Link } from "react-router-dom";
import swal from "sweetalert";

function Cart() {
  const userCart = useSelector((state) => state.cartReducer);
  const [checkoutPrice, setCheckoutPrice] = useState(0);
  const dispatch = useDispatch();

  useEffect(() => {
    if (userCart?.length > 0) {
      const total = userCart
        .map((item) => item.totalPrice)
        .reduce((prev, curr) => prev + curr, 0);
      setCheckoutPrice(Math.round(total));
    } else {
      setCheckoutPrice(0);
    }
  }, [userCart]);

  const handleItemQnty = (product) => {
    if (product.quantity > 1) {
      dispatch(subQuantity(product));
    } else {
      dispatch(removeItem(product.id));
    }
  };

  const handleEmptyCart = () => {
    swal({
      title: "Are you sure?",
      text: "This will remove all items from your cart.",
      icon: "warning",
      buttons: true,
      dangerMode: true,
    }).then((willDelete) => {
      if (willDelete) {
        dispatch(emptyCart());
        swal("Your cart is now empty!", { icon: "success" });
      }
    });
  };

  const handleCheckout = () => {
    if (userCart?.length > 0) {
      swal({
        title: "Order Placed!",
        text: "Your order has been placed successfully!",
        icon: "success",
      }).then(() => {
        dispatch(emptyCart());
        window.location.href = "/";
      });
    } else {
      swal({
        title: "Your cart is empty!",
        text: "Add some items before checking out.",
        icon: "info",
      });
    }
  };

  return (
    <>
      <Header />
      <div className="pt-32 mx-5">
        <h1 className="text-5xl font-bold my-5">Cart Summary</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Cart Table */}
          <div className="lg:col-span-2 rounded shadow p-5 bg-white">
            {userCart?.length > 0 ? (
              <table className="table-auto w-full border-collapse">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-center">#</th>
                    <th className="p-3 text-center">Name</th>
                    <th className="p-3 text-center">Image</th>
                    <th className="p-3 text-center">Quantity</th>
                    <th className="p-3 text-center">Price</th>
                    <th className="p-3 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {userCart.map((product, index) => (
                    <tr
                      key={product.id}
                      className="border-b hover:bg-gray-50 transition"
                    >
                      <td className="text-center p-3">{index + 1}</td>
                      <td className="text-center p-3">{product.title}</td>
                      <td className="text-center p-3">
                        <img
                          width="70"
                          height="70"
                          src={product.thumbnail}
                          alt={product.title}
                          className="mx-auto rounded-md"
                        />
                      </td>
                      <td className="p-3 text-center">
                        <div className="flex justify-center items-center">
                          <button
                            onClick={() => handleItemQnty(product)}
                            className="bg-gray-100 w-8 p-2 rounded-sm hover:bg-gray-200"
                          >
                            -
                          </button>
                          <input
                            type="text"
                            value={product.quantity}
                            className="border p-1 mx-3 rounded w-10 text-center"
                            readOnly
                          />
                          <button
                            onClick={() => dispatch(addQuantity(product))}
                            className="bg-gray-100 w-8 p-2 rounded-sm hover:bg-gray-200"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="text-center p-3 font-semibold">
                        ${product.totalPrice.toFixed(2)}
                      </td>
                      <td className="text-center p-3">
                        <button
                          onClick={() => dispatch(removeItem(product.id))}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-10 text-gray-600">
                <p className="text-lg mb-4">🛒 Your cart is empty!</p>
                <Link
                  to="/"
                  className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                >
                  Start Shopping
                </Link>
              </div>
            )}

            {userCart?.length > 0 && (
              <div className="flex justify-end mt-4">
                <button
                  onClick={handleEmptyCart}
                  className="text-white text-lg p-2 rounded mx-2 bg-red-500 hover:bg-red-600"
                >
                  Empty Cart
                </button>
                <Link
                  to="/"
                  className="text-white text-lg p-2 rounded mx-2 bg-blue-500 hover:bg-blue-600"
                >
                  Shop More
                </Link>
              </div>
            )}
          </div>

          {/* Summary Section */}
          <div className="rounded shadow p-5 bg-white">
            <h2 className="text-2xl mb-4">
              Total Amount :{" "}
              <span className="font-bold">
                ${userCart?.length > 0 ? checkoutPrice.toFixed(2) : "0.00"}
              </span>
            </h2>
            <hr />
            <button
              onClick={handleCheckout}
              className="rounded bg-green-500 hover:bg-green-600 p-3 text-white w-full mt-4 text-xl transition"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
