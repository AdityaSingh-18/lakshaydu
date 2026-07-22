import { NextResponse } from "next/server";
// DHYAN DE: Apna DB connection import check kar lena, jo path tu use karta hai wahi daalna
import { pool } from '../../../lib/db';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const college_id = searchParams.get("college_id");

    let query = "SELECT * FROM nearby_places";
    let values: any[] = [];

  
    if (college_id) {
      query += " WHERE college_id = ?";
      values.push(college_id);
    }

    const [rows] = await pool.execute(query, values);
    return NextResponse.json(rows, { status: 200 });
  } catch (error) {
    console.error("Database GET Error:", error);
    return NextResponse.json({ error: "Failed to fetch nearby places" }, { status: 500 });
  }
}

// ------------------------------------------------------
// 2. POST API - Naya Place Add karne ke liye
// ------------------------------------------------------
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { 
      college_id, category, name, slug, distance, 
      shortDescription, status, amenities, cover_image, gallery_images 
    } = body;

    // Validation (Important fields)
    if (!college_id || !name || !category) {
      return NextResponse.json({ error: "College ID, Name aur Category zaroori hai!" }, { status: 400 });
    }

    // Frontend se array aayega, usko JSON string bana kar DB me dalenge
    const amenitiesString = JSON.stringify(amenities || []);
    const galleryString = JSON.stringify(gallery_images || []);

    const query = `
      INSERT INTO nearby_places 
      (college_id, category, name, slug, distance, short_description, status, amenities, cover_image, gallery_images) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      college_id, 
      category, 
      name, 
      slug, 
      distance, 
      shortDescription, 
      status || 'Active', 
      amenitiesString, 
      cover_image || null, 
      galleryString
    ];

    const [result]: any = await pool.execute(query, values);

    return NextResponse.json({ 
      success: true, 
      message: "Place added successfully", 
      id: result.insertId 
    }, { status: 201 });

  } catch (error) {
    console.error("Database POST Error:", error);
    return NextResponse.json({ error: "Failed to save place" }, { status: 500 });
  }
}

// ------------------------------------------------------
// 3. PUT API - Place Update/Edit karne ke liye
// ------------------------------------------------------
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { 
      id, category, name, slug, distance, 
      shortDescription, status, amenities, cover_image, gallery_images 
    } = body;

    if (!id) {
      return NextResponse.json({ error: "Place ID is required for update" }, { status: 400 });
    }

    const amenitiesString = JSON.stringify(amenities || []);
    const galleryString = JSON.stringify(gallery_images || []);

    const query = `
      UPDATE nearby_places 
      SET category = ?, name = ?, slug = ?, distance = ?, short_description = ?, status = ?, amenities = ?, cover_image = ?, gallery_images = ?
      WHERE id = ?
    `;

    const values = [
      category, 
      name, 
      slug, 
      distance, 
      shortDescription, 
      status, 
      amenitiesString, 
      cover_image, 
      galleryString, 
      id
    ];

    await pool.execute(query, values);

    return NextResponse.json({ success: true, message: "Place updated successfully" }, { status: 200 });
  } catch (error) {
    console.error("Database PUT Error:", error);
    return NextResponse.json({ error: "Failed to update place" }, { status: 500 });
  }
}

// ------------------------------------------------------
// 4. DELETE API - Place Delete karne ke liye
// ------------------------------------------------------
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Place ID is required" }, { status: 400 });
    }

    const query = "DELETE FROM nearby_places WHERE id = ?";
    await pool.execute(query, [id]);

    return NextResponse.json({ success: true, message: "Place deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Database DELETE Error:", error);
    return NextResponse.json({ error: "Failed to delete place" }, { status: 500 });
  }
}