import { NextRequest, NextResponse } from "next/server";
import { fetchUsers, saveUser } from "@/app/utils/actions";

export async function GET(request: NextRequest) {
  console.log(request.url);
  console.log(request.nextUrl.searchParams.get("id"));
  const users = await fetchUsers();
  return NextResponse.json(users);
  console.log(users);
}

export async function POST(request: NextRequest) {
  const data = await request.formData();
  const newUser = {
    id: Date.now().toString(),
    firstName: data.get("firstName") as string,
    lastName: data.get("lastName") as string,
  };
  await saveUser(newUser);
  return NextResponse.json({ message: "User created successfully" });
}
