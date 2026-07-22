import { NextResponse } from 'next/server';
import { pool } from '../../../lib/db';
export const dynamic = 'force-dynamic';
// 1. GET - Fetch all colleges (with campus name)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const campus = searchParams.get("campus") || "";

    const name = searchParams.get("name");

    // Pagination
    const page = Math.max(parseInt(searchParams.get("page") || "1", 10), 1);
    const pageSize = 20;
    const offset = (page - 1) * pageSize;

    // If searching by exact name, keep existing behavior
    if (name) {
      const query = `
        SELECT colleges.*, campuses.name AS campus_name
        FROM colleges
        LEFT JOIN campuses ON colleges.campus_id = campuses.id
        WHERE colleges.name = ?
      `;

      const [rows]: any = await pool.execute(query, [name]);

      return NextResponse.json(rows[0] || {});
    }

    // Get total count
    const [countRows]: any = await pool.execute(
      `SELECT COUNT(*) AS total FROM colleges`
    );

    const total = countRows[0].total;

    // Total campuses (always database total)
    const [campusCountRows]: any = await pool.execute(`
      SELECT COUNT(*) AS total
      FROM campuses
    `);

    const totalCampuses = campusCountRows[0].total;

    // Campus list for dropdown
    const [campusRows]: any = await pool.execute(`
      SELECT name
      FROM campuses
      ORDER BY name ASC
    `);

    const campuses = campusRows.map((row: any) => row.name);

    const [constituentRows]: any = await pool.execute(`
      SELECT COUNT(*) AS total
      FROM colleges c
      INNER JOIN campuses cp ON c.campus_id = cp.id
      WHERE cp.name != 'Off Campus Colleges'
    `);

    const constituentTotal = constituentRows[0].total;

    // Count after filters
    let filteredCountQuery = `
    SELECT COUNT(*) AS total
    FROM colleges
    LEFT JOIN campuses
    ON colleges.campus_id = campuses.id
    `;

    const countValues: any[] = [];

    const countConditions: string[] = [];

    if (search) {
      countConditions.push(`
        (
          colleges.name LIKE ?
          OR colleges.short_name LIKE ?
        )
      `);

      const term = `%${search}%`;
      countValues.push(term, term);
    }

    if (campus) {
      countConditions.push(`campuses.name = ?`);
      countValues.push(campus);
    }

    if (countConditions.length) {
      filteredCountQuery += ` WHERE ${countConditions.join(" AND ")}`;
    }

    const [filteredRows]: any = await pool.execute(
      filteredCountQuery,
      countValues
    );

    const filteredTotal = filteredRows[0].total;

    // Get paginated data
   let query = `
    SELECT
      colleges.*,
      campuses.name AS campus_name
    FROM colleges
    LEFT JOIN campuses
    ON colleges.campus_id = campuses.id
    `;

    const queryValues: any[] = [];

    const conditions: string[] = [];

    if (search) {
      conditions.push(`
        (
          colleges.name LIKE ?
          OR colleges.short_name LIKE ?
        )
      `);

      const term = `%${search}%`;
      queryValues.push(term, term);
    }

    if (campus) {
      conditions.push(`campuses.name = ?`);
      queryValues.push(campus);
    }

    if (conditions.length) {
      query += ` WHERE ${conditions.join(" AND ")}`;
    }

    query += `
    ORDER BY colleges.id ASC
    LIMIT ? OFFSET ?
    `;

    queryValues.push(pageSize, offset);

    const [rows]: any = await pool.execute(query, queryValues);

    return NextResponse.json({
      data: rows,
      campuses,

      pagination: {
        page,
        pageSize,
        total: filteredTotal,
        totalPages: Math.ceil(filteredTotal / pageSize),
        hasNextPage: page < Math.ceil(filteredTotal / pageSize),
        hasPreviousPage: page > 1,
      },

      stats: {
        totalColleges: total,
        totalCampuses,
        constituentColleges: constituentTotal,
      },
    });
  } catch (error) {
    console.error("Database Fetch Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch colleges" },
      { status: 500 }
    );
  }
}

// 2. POST - Add new college
export async function POST(req: Request) {
  try {
    // Yahan req.json() se amenities nikala
    const { name, shortName, campus_id, location, courses, description, image, gallery_images, amenities } = await req.json();

    // Query mein amenities aur ek naya '?' add kiya
    const query = `
      INSERT INTO colleges (name, short_name, campus_id, location, courses, description, image, gallery_images, amenities) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `; 

    // Array mein amenities add kiya
    await pool.execute(query, [name, shortName, campus_id, location, courses, description, image, gallery_images, amenities]);

    return NextResponse.json({ success: true, message: "College added successfully" }, { status: 201 });
  } catch (error) {
    console.error("Database Insert Error:", error);
    return NextResponse.json({ error: "Failed to save college" }, { status: 500 });
  }
}

// 3. PUT - Update college
export async function PUT(req: Request) {
  try {
    // Yahan req.json() se amenities nikala
    const { id, name, shortName, campus_id, location, courses, description, image, gallery_images, amenities } = await req.json();

    // SET ke andar amenities = ? add kiya
    const query = `
      UPDATE colleges 
      SET name = ?, short_name = ?, campus_id = ?, location = ?, courses = ?, description = ?, image = ?, gallery_images = ?, amenities = ?
      WHERE id = ?
    `;

    // Array mein amenities daala (id se theek pehle)
    await pool.execute(query, [name, shortName, campus_id, location, courses, description, image, gallery_images, amenities, id]);

    return NextResponse.json({ success: true, message: "College updated successfully" }, { status: 200 });
  } catch (error) {
    console.error("Database Update Error:", error);
    return NextResponse.json({ error: "Failed to update college" }, { status: 500 });
  }
}

// 4. DELETE - Delete college
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    const query = `DELETE FROM colleges WHERE id = ?`;
    await pool.execute(query, [id]);

    return NextResponse.json({ success: true, message: "College deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete college" }, { status: 500 });
  }
}