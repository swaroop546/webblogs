const ProductCard = () => {
    return(
        <div className="border-1 bg-yellow-200 border-black w-[300px] h-[400px] flex flex-col justify-center items-center rounded-xl gap-10 py-4 ">
            <img src="react.svg" alt="product image" className="w-[100px] border-violet-600 rounded-full h-[100px]  border-2 cursor-pointer hover:w-[105px]"/>
            <div className="flex flex-col justify-center items-center gap-5">
                <h2 className="font-bold text-4xl text-blue-600">Product Title</h2>
                <p className="text-xl text-gray-700 text-center">This is a sample product for testing the website.</p>
                <p className="text-2xl text-bold text-orange-500 ">$29.99</p>
            </div>
            <button className="bg-green-400 text-white w-[90%] py-3 rounded-3xl cursor-pointer hover:bg-green-950">Add to Cart</button>
        </div>
    )

}

export default ProductCard;