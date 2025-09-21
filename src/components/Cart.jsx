import { useContext } from "react";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { ModalContext } from "../context/ModalContext";

const Cart = ({ cart, uniqCart, totalPrice, handleDeleteCart, name }) => {
    const { showModal , setShowModal } = useContext(ModalContext)
    return (
        <div>
            {cart.length == 0 ?
                <div className=" flex-col items-center">
                    <img className="block mx-auto" src="/images/illustration-empty-cart.svg" alt="" />
                    <p className="text-xs text-center">Your added items will appear here</p>
                </div>
                :
                <div>
                    <div className={`${showModal ? "max-h-[450px] md:max-h-[175px]" : ""} flex flex-col gap-2 max-h-[175px] overflow-auto`}>
                        {uniqCart.map((item, index) => {
                            const filterCart = cart.filter((f) => {
                                return f.id == item.id;
                            })

                            return (
                                <div key={index + 1} className="flex  justify-between items-center border-b border-gray-200 pb-3">
                                    <div className="space-y-2 flex gap-2 items-center">
                                        {name == "confirm" &&
                                            <div>
                                                <img className="w-8 h-8 rounded-md mt-2" src={`${item.image.desktop}`} alt="" />
                                            </div>
                                        }
                                        <div className="space-y-2">
                                            <p className="text-xs font-bold">{item.name}</p>
                                            <div className="flex items-center gap-3 text-xs">
                                                <span className="text-orange-700 font-bold">{filterCart.length}<span>&times;</span></span>
                                                <span>@ ${(item.price).toFixed(2)}</span>
                                                {name != "confirm" && <span>${((item.price) * filterCart.length).toFixed(2)}</span>}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="cursor-pointer">
                                        {name == "confirm" ?
                                            <span>${((item.price) * filterCart.length).toFixed(2)}</span>
                                            :
                                            <button onClick={() => { handleDeleteCart(item) }}>
                                                <IoIosCloseCircleOutline size={20} />
                                            </button>
                                        }
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <div className="flex items-center justify-between mt-3 my-4">
                        <p className="text-sm">Order Total</p>
                        <p className="text-xl font-bold">${totalPrice.toFixed(2)}</p>
                    </div>
                    {name != "confirm" &&
                        <div className="flex gap-2 justify-center items-center text-xs bg-orange-50 py-2 rounded-md mb-4">
                            <img src="/images/icon-carbon-neutral.svg" alt="" />
                            <p className="text-nowrap">This is a <strong>carbon-neutral</strong> delivery</p>
                        </div>
                    }
                    <div>
                        {name == "confirm" ?
                            <button className="text-white bg-orange-700 w-full py-2 rounded-full text-sm">Start New Order</button>
                            :
                            <button onClick={()=>{setShowModal(true)}} className="text-white bg-orange-700 w-full py-2 rounded-full text-sm">Confirm Order</button>
                        }
                    </div>
                </div>
            }


        </div>
    );
}

export default Cart;
