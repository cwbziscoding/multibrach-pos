import { connectDB } from "@/lib/db";
import ProductModel from "@/lib/models/products.model";
import { NextResponse } from "next/server";

export const GET = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectDB();
    const { id } = await params;
    const product = await ProductModel.findById(id);
    return NextResponse.json({ data: product, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};

export const PATCH = async (
  req: Request,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) => {
  try {
    await connectDB();
    const { id } = await params;
    const product = await ProductModel.findByIdAndUpdate(id);
    return NextResponse.json({ data: product, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};

export const PUT = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectDB();
    const { id } = await params;
    const product = await ProductModel.findByIdAndUpdate(id);
    return NextResponse.json({ data: product, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};

export const DELETE = async (
  req: Request,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) => {
  try {
    await connectDB();
    const { id } = await params;
    const product = await ProductModel.findByIdAndDelete(id);
    return NextResponse.json({ data: product, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};
