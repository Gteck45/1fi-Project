"use client";
import Link from "next/link";
import Navbar from "./components/Navbar";
import { useEffect, useState } from "react";
import axios from 'axios'

export default function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        console.log(response.data);
        setProducts(response.data);
      } catch (error) { console.error("Error fetching products:", error); }
    }
    fetchProducts();
  }, [])
  return (<>
    <main className="min-h-screen w-screen bg-gray-200 ">
      <Navbar />
      <div className="Products text-black justify-center">
        <h1 className="text-center font-geist mt-[3px] text-2xl font-bold">New Launches for you</h1>
        <div className="flex flex-wrap justify-center mt-6 gap-6">
          {products.length > 0 ? (
            products.map((products, index) => (< div key={index} className="w-64 h-80 bg-white rounded-lg shadow-md p-4 cursor-pointer">
              <Link href={`/products/${products._id}`}> <img src={`${products.image[0]?.url}`} alt="Product 1" className="w-full h-40 object-contain rounded-md" />
                <h2 className="text-lg font-semibold mt-4">{products?.name}</h2>
                <p className="text-black mt-2 font-bold text-2xl">₹{products?.price.toLocaleString("en-IN")}</p>
                <p className="text-gray-600 mt-2 text-sm ">₹<span className=" line-through">{products?.mrp}</span>  <span className="mx-3 text-green-400">{((products.mrp - products.price) / products.mrp * 100).toFixed(2)}%</span></p></Link>
            </div>))) : (<h1>no product avalable</h1>)
          }

        </div>
      </div>
    </main ></>
  );
}
