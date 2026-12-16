import { NextResponse } from "next/server";
import { registerUser } from "@/lib/db/store";
import { setSessionCookie } from "@/lib/auth/session";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email?: string;
      password?: string;
      fullName?: string;
      organization?: string;
    };

    const result = registerUser({
      email: body.email || "",
      password: body.password || "",
      fullName: body.fullName || "",
      organization: body.organization || "",
    });

    if (result.error || !result.user) {
      return NextResponse.json({ error: result.error || "Registration failed." }, { status: 400 });
    }

    await setSessionCookie(result.user);
    return NextResponse.json(
      {
        user: {
          id: result.user.id,
          email: result.user.email,
          fullName: result.user.fullName,
          organization: result.user.organization,
          role: result.user.role,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
