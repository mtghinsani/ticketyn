import { login } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email } = await request.json();
  const user = await login(email);
  
  if (user) {
    return NextResponse.json(user);
  }
  
  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
