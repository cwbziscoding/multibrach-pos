import { connectDB } from "@/lib/db";
import BranchModel from "@/lib/models/branches.model";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    await connectDB();
    const branches = await BranchModel.find();
    return NextResponse.json({ data: branches, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};

export const POST = async (req: Request) => {
  try {
    await connectDB();
    const body = await req.json();
    const branch = await BranchModel.create(body);
    return NextResponse.json({ data: branch, status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};
