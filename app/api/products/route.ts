import { connectDB } from "@/lib/db";
import ProductModel from "@/lib/models/products.model";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectDB();
    const products = await ProductModel.find();
    return NextResponse.json({ data: products, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};

export const POST = async (req: Request) => {
  try {
    await connectDB();
    const body = await req.json();
    const product = await ProductModel.create(body);
    return NextResponse.json({ data: product, status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};
