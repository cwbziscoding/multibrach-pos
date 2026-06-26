import { connectDB } from "@/lib/db";
import TransactionModel from "@/lib/models/transactions.model";
import { NextResponse } from "next/server";

export const GET = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectDB();
    const { id } = await params;
    const transaction = await TransactionModel.findById(id);
    return NextResponse.json({ data: transaction, status: 200 });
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
    const transaction = await TransactionModel.findByIdAndUpdate(id);
    return NextResponse.json({ data: transaction, status: 200 });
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
    const transaction = await TransactionModel.findByIdAndUpdate(id);
    return NextResponse.json({ data: transaction, status: 200 });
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
    const transaction = await TransactionModel.findByIdAndDelete(id);
    return NextResponse.json({ data: transaction, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};
