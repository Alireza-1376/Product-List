import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { MdAddShoppingCart } from "react-icons/md";

const Products = ({data,uniqCart ,cart,addToCart ,hanldeDeleteOneItem}) => {
    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 gap-y-8">
                {data.map((item) => {
                    const inCart = uniqCart.some(c => c.id == item.id)

                    const filterCart = cart.filter((f) => {
                        return f.id == item.id;
                    })

                    return (
                        <div key={item.id}>
                            <div className="relative">
                                <img className="rounded-lg hidden md:block" src={item.image.desktop} alt="" />
                                <img className="rounded-lg md:hidden" src={item.image.mobile} alt="" />
                                <div className="absolute overflow-hidden z-10 bg-white -bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-gray-400 cursor-pointer">
                                    {inCart == true ?
                                        <div className="flex justify-between items-center gap-6 px-6 py-2 bg-orange-600">
                                            <button onClick={() => { hanldeDeleteOneItem(item) }} className="text-white">
                                                <CiCircleMinus size={24} />
                                            </button>
                                            <p className="text-white">{filterCart.length}</p>
                                            <button onClick={() => { addToCart(item) }} className="text-white">
                                                <CiCirclePlus size={24} />
                                            </button>
                                        </div>
                                        :
                                        <div onClick={() => { addToCart(item) }} className="flex items-center gap-3 px-6 py-2">
                                            <p className="text-orange-700">
                                                <MdAddShoppingCart size={20} />
                                            </p>
                                            <p className="text-nowrap">Add To Cart</p>
                                        </div>
                                    }
                                </div>

                            </div>
                            <div className="mt-5">
                                <p className="text-gray-600">{item.category}</p>
                                <p className="font-bold">{item.name}</p>
                                <p className="text-orange-800 font-bold">{`$${(item.price).toFixed(2)}`}</p>
                            </div>
                        </div>
                    )
                })}
            </div>

        </div>
    );
}

export default Products;
