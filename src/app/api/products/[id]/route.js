import { NextResponse } from "next/server";
import connectDB from '../../../../../lib/mongoose';
import Product from '../../../../../models/Products';
export async function GET(request, { params }) {
    const { id } =await params;

    await connectDB();

    const product = await Product.findById(id);
console.log(product);
    if (!product) {
        return NextResponse.json(
            { error: "Product not found" },
            { status: 404 }
        );
    }

    return NextResponse.json(product);
}