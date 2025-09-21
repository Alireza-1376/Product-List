import { useContext } from "react";
import Cart from "./Cart";
import { ModalContext } from "../context/ModalContext";

const Confirm = ({ cart, uniqCart, totalPrice, handleDeleteCart }) => {
    const { showModal , setShowModal } = useContext(ModalContext)
    return (
        <>
            {showModal &&

                <>
                    <div onClick={()=>{setShowModal(false)}} className="bg-black/50 fixed left-0 top-0 right-0 bottom-0 z-20 overflow-hidden"></div>
                    <div className="fixed bottom-0 md:bottom-auto w-full md:top-1/2 md:-translate-y-1/2 z-40 bg-white px-8 md:px-4 py-4 rounded-lg shadow-md md:w-96">
                        <div>
                            <div>
                                <img src="/images/icon-order-confirmed.svg" alt="" />
                            </div>
                            <div className="w-full">
                                <h2 className="text-2xl font-bold">Order Confirmed</h2>
                                <p className="text-xs text-gray-400">We hope you enjoy your food!</p>
                            </div>
                        </div>
                        <div className="mt-6">
                            <Cart
                                name="confirm"
                                cart={cart}
                                uniqCart={uniqCart}
                                totalPrice={totalPrice}
                                handleDeleteCart={handleDeleteCart}
                            />
                        </div>
                    </div>
                </>
            }
        </>
    );
}

export default Confirm;
