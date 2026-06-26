import { connectDB } from "@/lib/db";
import UserModel from "@/lib/models/user.model";
import { NextResponse } from "next/server";

export const GET = async (
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) => {
  try {
    await connectDB();
    const { id } = await params;
    const user = await UserModel.findById(id);
    return NextResponse.json({ data: user, status: 200 });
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
    const user = await UserModel.findByIdAndUpdate(id);
    return NextResponse.json({ data: user, status: 200 });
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
    const user = await UserModel.findByIdAndUpdate(id);
    return NextResponse.json({ data: user, status: 200 });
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
    const user = await UserModel.findByIdAndDelete(id);
    return NextResponse.json({ data: user, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};
