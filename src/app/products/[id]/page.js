"use client";

import Navbar from "@/app/components/Navbar";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";


export default function ProductPage() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState(0);
    const [contactDetails, setContactDetails] = useState('')
    const [selectedEmi, setSelectedEmi] = useState(null);
    const calculateEMI = (price, interest, months) => {
        const r = interest / 12 / 100;

        if (r === 0) return Math.round(price / months);

        const emi =
            (price * r * Math.pow(1 + r, months)) /
            (Math.pow(1 + r, months) - 1);

        return Math.round(emi);
    };
    const emiPlans = [
        { months: 3, interest: 0 },
        { months: 6, interest: 0 },
        { months: 12, interest: 0 },
        { months: 24, interest: 0 },
        { months: 36, interest: 10 },
        { months: 48, interest: 10 },
        { months: 60, interest: 10 },
    ];
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.get("/api/products/" + id);
                setProduct(response.data);
                console.log(response.data);
            } catch (error) {
                console.error("Error fetching", error);
            }
        };

        if (id) fetchProduct();
    }, [id]);
    const handleQuery = async () => {
        try {
            const response = await axios.post('/api/products/Create/query', {
                contact: contactDetails,
                mrp: product.mrp,
                price: product.price,
                modal: { color: product.image[selectedImage].color, url: product.image[selectedImage].url, name: product.name },
                emiDetails: selectedEmi ? [{
                    emi: selectedEmi.emi,
                    months: selectedEmi.months,
                    interest: selectedEmi.interest,
                    total: selectedEmi.total
                }] : []
            });
            console.log(response.data);
            notify("Team will contact you soon");
            setContactDetails('');
            setSelectedEmi(null);
        } catch (error) {
            console.log(error);
            notify("Failed to submit query");
        }
    };

    const notify = (message) => toast(message);
    return (
        <>
            <main className="  bg-gray-200 text-black">
                <Navbar />
                <ToastContainer />

                {product && (

                    <div className="container mx-auto ">
                        <div className="flex justify-center mt-6 md:flex-row flex-col gap-6 " >
                            <div className="bg-white p-6 rounded shadow   lg:w-1/3">
                                <p className="text-red-500 font-bold">NEW</p>
                                <h2 className="font-mono text-gray-950 text-4xl mt-4">{product.name}</h2>
                                <img
                                    src={`${process.env.NEXT_PUBLIC_API_URL}/${product?.image?.[selectedImage]?.url}`}
                                    className="h-[60vh] w-full object-contain"
                                />

                                <p className="text-gray-600 text-center">Avalable in {product.image?.length || 0} colors</p>
                                {product.image?.length > 1 && (
                                    <div className="flex justify-center mt-4 gap-4 ">
                                        {product.image.map((img, index) => (
                                            <div key={index}>
                                                <img

                                                    src={`${process.env.NEXT_PUBLIC_API_URL}/${img.url}`}
                                                    className={`h-16 w-16 object-contain border rounded cursor-pointer p-2 ${selectedImage === index ? 'border-red-500' : ''}`}
                                                    onClick={() => setSelectedImage(index)}
                                                />
                                                <span className="inline-block text-xs text-gray-500 w-[50px] overflow-hidden">
                                                    {img.color}
                                                </span>
                                            </div>

                                        ))}
                                    </div>)}


                            </div>
                            <div className="bg-gray-300 p-6 rounded shadow  lg:w-1/3">
                                <h2 className="text-3xl">₹{product.price.toLocaleString("en-IN")}</h2>
                                <h3 className=""><span className="text-sm line-through">₹{product.mrp.toLocaleString("en-IN")} </span><span className="text-green-500 mx-3">{((product.mrp - product.price) / product.mrp * 100).toFixed(2)}% off</span></h3>
                                <p className="text-2xl">EMI Plans Backed by mutual funds</p>
                                <div className="prices-emi">
                                    {emiPlans.map((plan) => {
                                        const emi = calculateEMI(product.price, plan.interest, plan.months);

                                        return (
                                            <div
                                                key={plan.months}
                                                onClick={() => {
                                                    setSelectedEmi({
                                                        months: plan.months,
                                                        interest: plan.interest,
                                                        emi,
                                                        total: emi * plan.months,
                                                    })
                                                    console.log(selectedEmi)
                                                }
                                                }
                                                className={`emi-option bg-white cursor-pointer border p-4 rounded mt-4 transition 
        ${selectedEmi?.months === plan.months ? "border-green-500 border-2" : ""}`}
                                            >
                                                <div className="flex justify-between">
                                                    <p className="text-lg font-bold">
                                                        ₹{emi.toLocaleString("en-IN")} × {plan.months} months
                                                    </p>

                                                    <p className="text-sm">
                                                        {plan.interest === 0 ? "0% interest" : `${plan.interest}% interest`}
                                                    </p>
                                                </div>

                                                <p className="text-sm text-green-500 mt-2">
                                                    Additional Cashback upto ₹7,500
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                                <input value={contactDetails} onChange={(e) => { setContactDetails(e.target.value) }} type="text" name="name" id="" className="p-2 m-2 outline" placeholder="Enter Your contact number" />
                                <button disabled={selectedEmi === null} className={`bg-green-500 text-white px-4 py-2 rounded mt-4 hover:bg-green-600 transition ${selectedEmi === null ? 'opacity-50 cursor-not-allowed' : ''}`} onClick={() => { handleQuery() }}>Make query</button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}