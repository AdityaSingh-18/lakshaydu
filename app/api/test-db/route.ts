import { NextResponse } from 'next/server';
import { pool } from '../../../lib/db'; // Wahi file jo humne abhi banayi

export async function GET() {
  try {
    // 1. Connection check karne ke liye simple query
    const [rows] = await pool.query('SELECT 1 + 1 AS result');
    
    // 2. Agar query chal gayi toh success
    return NextResponse.json({ 
      message: "Database connected successfully!", 
      data: rows 
    });
  } catch (error) {
    // 3. Agar error aayi toh details bata dega
    console.error("DB Connection Error:", error);
    return NextResponse.json({ 
      message: "Database connection failed!", 
      error: error 
    }, { status: 500 });
  }
}