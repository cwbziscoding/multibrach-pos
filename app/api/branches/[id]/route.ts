import { connectDB } from "@/lib/db";
import BranchModel from "@/lib/models/branches.model";
import { NextResponse } from "next/server";

export const GET = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectDB();
    const { id } = await params;
    const branch = await BranchModel.findById(id);
    return NextResponse.json({ data: branch, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};

export const PATCH = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  try {
    await connectDB();
    const { id } = await params;
    const branch = await BranchModel.findByIdAndUpdate(id);
    return NextResponse.json({ data: branch, status: 200 });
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
    const branch = await BranchModel.findByIdAndUpdate(id);
    return NextResponse.json({ data: branch, status: 200 });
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
    const branch = await BranchModel.findByIdAndDelete(id);
    return NextResponse.json({ data: branch, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};
