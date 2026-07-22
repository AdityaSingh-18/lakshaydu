import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";

import { pool } from '../../../../lib/db'; 

import { verifyAuthToken } from "@/lib/auth";

interface UserRow extends RowDataPacket {
  id: number;
  first_name: string;
  email: string;
  mobile: string;
  status: "active" | "blocked";
}

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication required",
        },
        { status: 401 }
      );
    }

    const payload = await verifyAuthToken(token);

    if (!payload) {
      const response = NextResponse.json(
        {
          success: false,
          message: "Session expired",
        },
        { status: 401 }
      );

      response.cookies.delete("auth_token");
      return response;
    }

    const [users] = await pool.execute<UserRow[]>(
      `SELECT id, first_name, email, mobile, status
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [payload.userId]
    );

    if (users.length === 0 || users[0].status !== "active") {
      const response = NextResponse.json(
        {
          success: false,
          message: "User account is unavailable",
        },
        { status: 401 }
      );

      response.cookies.delete("auth_token");
      return response;
    }

    const user = users[0];

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        firstName: user.first_name,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    console.error("Get user error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify session",
      },
      { status: 500 }
    );
  }
}