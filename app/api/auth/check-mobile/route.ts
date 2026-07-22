import { NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2";
import { pool } from '../../../../lib/db'; 

import {
  isValidIndianMobile,
  normalizeMobile,
} from "@/lib/mobile";

interface UserRow extends RowDataPacket {
  id: number;
  status: "active" | "blocked";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const mobile = normalizeMobile(body.mobile);

    if (!isValidIndianMobile(mobile)) {
      return NextResponse.json(
        {
          success: false,
          message: "Enter a valid 10-digit mobile number",
        },
        { status: 400 }
      );
    }

    const [users] = await pool.execute<UserRow[]>(
      `SELECT id, status
       FROM users
       WHERE mobile = ?
       LIMIT 1`,
      [mobile]
    );

    return NextResponse.json({
      success: true,
      exists: users.length > 0,
    });
  } catch (error) {
    console.error("Check mobile error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to check mobile number",
      },
      { status: 500 }
    );
  }
}