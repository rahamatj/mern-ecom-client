import { useCartStore } from "@/store/useCartStore.js";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Cart = () => {
    const navigate = useNavigate();

    const cart = useCartStore(state => state.cart);
    const handleProductDecrement = useCartStore(state => state.handleProductDecrement);
    const handleProductIncrement = useCartStore(state => state.handleProductIncrement);
    const totalPriceOfProduct = useCartStore(state => state.totalPriceOfProduct);
    const removeFromCart = useCartStore(state => state.removeFromCart);

    const API_URL = import.meta.env.VITE_API_URL;

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [country, setCountry] = useState("");
    const [city, setCity] = useState("");
    const [zipCode, setZipCode] = useState("");
    const [address, setAddress] = useState("");
    const [total, setTotal] = useState(0);

    const calculateSubtotal = () => {
        let subtotal = 0;
        cart.forEach(product => {
            subtotal += totalPriceOfProduct(product._id);
        });

        subtotal = parseFloat(subtotal);
        subtotal = Math.round(subtotal * 100) / 100
        subtotal = (+subtotal).toFixed(2);

        return subtotal;
    };

    const goToCheckout = async (e) => {
        e.preventDefault();

        await fetch(`${API_URL}/api/checkout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                user: {
                    name: name,
                    email: email,
                    country: country,
                    city: city,
                    zipCode: zipCode,
                    address: address,
                    cart: cart,
                    total: total
                },
            }),
        });

        navigate("/checkout");
    };

    return (
        <>
            <form className="bg0 p-t-75 p-b-85">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-10 col-xl-7 m-lr-auto m-b-50">
                            <div className="m-l-25 m-r--38 m-lr-0-xl">
                                <div className="wrap-table-shopping-cart">
                                    <table className="table-shopping-cart">
                                        <thead>
                                            <tr className="table_head">
                                                <th className="column-1">Product</th>
                                                <th className="column-2"></th>
                                                <th className="column-3">Price</th>
                                                <th className="column-4">Quantity</th>
                                                <th className="column-5">Total</th>
                                                <th className="column-6">Actions</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {
                                                cart.map((product, index) => (
                                                    <tr key={index} className="table_row">
                                                        <td className="column-1">
                                                            <div className="how-itemcart1">
                                                                <img src={product.image} alt="IMG" />
                                                            </div>
                                                        </td>
                                                        <td className="column-2">{product.name}</td>
                                                        <td className="column-3">$ {product.price}</td>
                                                        <td className="column-4">
                                                            <div className="wrap-num-product flex-w m-l-auto m-r-0">
                                                                <div
                                                                    onClick={() => handleProductDecrement(product._id)}
                                                                    className="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m">
                                                                    <i className="fs-16 zmdi zmdi-minus"></i>
                                                                </div>

                                                                <input className="mtext-104 cl3 txt-center num-product"
                                                                    type="number" value={product.qty} />

                                                                <div onClick={() => handleProductIncrement(product._id)} className="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m">
                                                                    <i className="fs-16 zmdi zmdi-plus"></i>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td className="column-5">$ {totalPriceOfProduct(product._id)}</td>
                                                        <td className="column-6 p-r-50">
                                                            <button onClick={() => removeFromCart(index)}>
                                                                Remove
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div className="col-sm-10 col-lg-7 col-xl-5 m-lr-auto m-b-50">
                            <div className="bor10 p-lr-40 p-t-30 p-b-40 m-l-63 m-r-40 m-lr-0-xl p-lr-15-sm">
                                <h4 className="mtext-109 cl2 p-b-30">
                                    Cart Totals
                                </h4>

                                <div className="flex-w flex-t bor12 p-b-13">
                                    <div className="size-208">
                                        <span className="stext-110 cl2">
                                            Subtotal:
                                        </span>
                                    </div>

                                    <div className="size-209">
                                        <span className="mtext-110 cl2">
                                            $ {calculateSubtotal()}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex-w flex-t bor12 p-t-15 p-b-30">
                                    <div className="size-208 w-full-ssm">
                                        <span className="stext-110 cl2">
                                            Shipping:
                                        </span>
                                    </div>

                                    <div className="size-209 p-r-18 p-r-0-sm w-full-ssm">

                                        <div className="p-t-15">
                                            <div className="rs1-select2 rs2-select2 bor8 bg0 m-b-12 m-t-9">
                                                <input className="stext-111 cl8 plh3 size-111 p-lr-15" type="text"
                                                    name="name" value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
                                            </div>

                                            <div className="rs1-select2 rs2-select2 bor8 bg0 m-b-12 m-t-9">
                                                <input className="stext-111 cl8 plh3 size-111 p-lr-15" type="email"
                                                    name="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                                            </div>

                                            <div className="rs1-select2 rs2-select2 bor8 bg0 m-b-12 m-t-9">
                                                <input className="stext-111 cl8 plh3 size-111 p-lr-15" type="text"
                                                    name="country" placeholder="Country" value={country} onChange={e => setCountry(e.target.value)} />
                                            </div>

                                            <div className="bor8 bg0 m-b-12">
                                                <input className="stext-111 cl8 plh3 size-111 p-lr-15" type="text"
                                                    name="state" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
                                            </div>

                                            <div className="bor8 bg0 m-b-12">
                                                <input className="stext-111 cl8 plh3 size-111 p-lr-15" type="text"
                                                    name="address" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
                                            </div>

                                            <div className="bor8 bg0 m-b-22">
                                                <input className="stext-111 cl8 plh3 size-111 p-lr-15" type="text"
                                                    name="postcode" placeholder="Postcode / Zip" value={zipCode} onChange={e => setZipCode(e.target.value)} />
                                            </div>

                                            <input type="hidden" name="total" value={calculateSubtotal()} onChange={e => setTotal(e.target.value)} />

                                        </div>
                                    </div>
                                </div>

                                <div className="flex-w flex-t p-t-27 p-b-33">
                                    <div className="size-208">
                                        <span className="mtext-101 cl2">
                                            Total:
                                        </span>
                                    </div>

                                    <div className="size-209 p-t-1">
                                        <span className="mtext-110 cl2">
                                            $ {calculateSubtotal()}
                                        </span>
                                    </div>
                                </div>

                                <Link
                                    className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer"
                                    to="/checkout" onClick={() => handleCheckout(e)}>
                                    Proceed to Checkout
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </form >
        </>
    )
}
export default Cart
