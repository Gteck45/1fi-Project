import { NextResponse } from "next/server";
import connectDB from '../../../../../lib/mongoose';
import Product from '../../../../../models/Products';
export async function POST(request) {
    const { name, mrp, price, image } = await request.json();
    await connectDB();
    const newProduct = new Product({ name, mrp, price, image });
    await newProduct.save();
    return NextResponse.json(newProduct);
}
