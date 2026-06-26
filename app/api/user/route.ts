import { connectDB } from "@/lib/db";
import UserModel from "@/lib/models/user.model";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export const GET = async () => {
  try {
    await connectDB();
    const users = await UserModel.find();
    return NextResponse.json({ data: users, status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};

export const POST = async (req: Request) => {
  try {
    await connectDB();
    const { username, password, role_id, branch_id } = await req.json();
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await UserModel.create({
      username,
      password: hashedPassword,
      role_id,
      branch_id,
    });
    return NextResponse.json({ data: user, status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message, status: 500 });
  }
};
