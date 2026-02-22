import { NextResponse } from "next/server";
import connectDB from '../../../../../../lib/mongoose';
import Query from '../../../../../../models/Query';
export async function POST(request) {
    try {
        const { contact, mrp, price, modal, emiDetails } = await request.json();
        await connectDB();
        const newQuery = new Query({ contact, mrp, price, modal, emiDetails });
        await newQuery.save();
        return NextResponse.json(newQuery);
    } catch (error) {
        return NextResponse.json({ error: "Failed to create query", details: error.message }, { status: 500 });
    }
}

export async function GET() {
    try {
        await connectDB();
        const queries = await Query.find();
        return NextResponse.json(queries);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch queries", details: error.message }, { status: 500 });
    }
}