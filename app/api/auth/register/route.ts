import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type {
  ResultSetHeader,
  RowDataPacket,
} from "mysql2";

import { pool } from '../../../../lib/db'; 

import { createAuthToken } from "@/lib/auth";
import {
  isValidIndianMobile,
  normalizeMobile,
} from "@/lib/mobile";

interface ExistingUserRow extends RowDataPacket {
  id: number;
  mobile: string;
  email: string;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const firstName = String(body.firstName ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const mobile = normalizeMobile(body.mobile);
    const password = String(body.password ?? "");

    if (firstName.length < 2 || firstName.length > 100) {
      return NextResponse.json(
        {
          success: false,
          message: "First name must contain 2 to 100 characters",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid email address",
        },
        { status: 400 }
      );
    }

    if (!isValidIndianMobile(mobile)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid 10-digit mobile number",
        },
        { status: 400 }
      );
    }

    if (
      password.length < 8 ||
      !/[A-Za-z]/.test(password) ||
      !/\d/.test(password)
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Password must have at least 8 characters, one letter and one number",
        },
        { status: 400 }
      );
    }

    const [existingUsers] = await pool.execute<ExistingUserRow[]>(
      `SELECT id, mobile, email
       FROM users
       WHERE mobile = ? OR email = ?
       LIMIT 1`,
      [mobile, email]
    );

    if (existingUsers.length > 0) {
      const existing = existingUsers[0];

      return NextResponse.json(
        {
          success: false,
          message:
            existing.mobile === mobile
              ? "This mobile number is already registered"
              : "This email address is already registered",
        },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO users
        (first_name, email, mobile, password)
       VALUES (?, ?, ?, ?)`,
      [firstName, email, mobile, passwordHash]
    );

    const token = await createAuthToken({
      userId: result.insertId,
      mobile,
    });

    const cookieStore = await cookies();

    cookieStore.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully",
        user: {
          id: result.insertId,
          firstName,
          email,
          mobile,
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Registration error:", error);

    const mysqlError = error as {
      code?: string;
    };

    if (mysqlError.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        {
          success: false,
          message: "Mobile number or email is already registered",
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create account",
      },
      { status: 500 }
    );
  }
}