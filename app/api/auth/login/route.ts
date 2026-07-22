import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";

import { pool } from '../../../../lib/db'; 

import { createAuthToken } from "@/lib/auth";
import {
  isValidIndianMobile,
  normalizeMobile,
} from "@/lib/mobile";

interface UserRow extends RowDataPacket {
  id: number;
  first_name: string;
  email: string;
  mobile: string;
  password: string;
  status: "active" | "blocked";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const mobile = normalizeMobile(body.mobile);
    const password = String(body.password ?? "");

    if (!isValidIndianMobile(mobile) || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Mobile number and password are required",
        },
        { status: 400 }
      );
    }

    const [users] = await pool.execute<UserRow[]>(
      `SELECT
          id,
          first_name,
          email,
          mobile,
          password,
          status
       FROM users
       WHERE mobile = ?
       LIMIT 1`,
      [mobile]
    );

    if (users.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid mobile number or password",
        },
        { status: 401 }
      );
    }

    const user = users[0];

    if (user.status === "blocked") {
      return NextResponse.json(
        {
          success: false,
          message: "Your account has been blocked",
        },
        { status: 403 }
      );
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid mobile number or password",
        },
        { status: 401 }
      );
    }

    const token = await createAuthToken({
      userId: user.id,
      mobile: user.mobile,
    });

    const cookieStore = await cookies();

    cookieStore.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        firstName: user.first_name,
        email: user.email,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to login",
      },
      { status: 500 }
    );
  }
}