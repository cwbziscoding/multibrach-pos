import { connectDB } from "@/lib/db";
import TransactionModel from "@/lib/models/transactions.model";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectDB();
    const transactions = await TransactionModel.find();
    return NextResponse.json({ data: transactions, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};

export const POST = async (req: Request) => {
  try {
    await connectDB();
    const body = await req.json();
    const transaction = await TransactionModel.create(body);
    return NextResponse.json({ data: transaction, status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};
