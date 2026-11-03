import { NextResponse } from "next/server";
import { createAdminSession } from "@/lib/adminAuth";


export async function POST(request) {
  try {
    const { username, password } = await request.json();

    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminUsername || !adminPassword) {
      return NextResponse.json(
        { error: "Admin credentials are not configured." },
        { status: 500 }
      );
    }

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      username !== adminUsername ||
      password !== adminPassword
    ) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    await createAdminSession();

    return NextResponse.json({ message: "Login successful." });
  } catch {
    return NextResponse.json(
      { error: "Unable to log in. Please try again." },
      { status: 400 }
    );
  }
}
