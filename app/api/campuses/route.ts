import { NextResponse } from 'next/server';
import { pool } from '../../../lib/db'; 

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";

    // Pagination
    const page = Math.max(parseInt(searchParams.get("page") || "1", 10), 1);
    const pageSize = 20;
    const offset = (page - 1) * pageSize;

    // Total campuses
    const [countRows]: any = await pool.execute(`
      SELECT COUNT(*) AS total
      FROM campuses
    `);

    const totalCampuses = countRows[0].total;

    let filteredCountQuery = `
      SELECT COUNT(*) AS total
      FROM campuses
    `;

    const countValues: any[] = [];

    if (search) {
      filteredCountQuery += `
        WHERE
          name LIKE ?
          OR city LIKE ?
          OR location LIKE ?
      `;

      const term = `%${search}%`;
      countValues.push(term, term, term);
    }

    const [filteredRows]: any = await pool.execute(
      filteredCountQuery,
      countValues
    );

    const filteredTotal = filteredRows[0].total;

    // Paginated campuses with college count
    let query = `
      SELECT
        campuses.*,
        COUNT(colleges.id) AS college_count
      FROM campuses
      LEFT JOIN colleges
        ON campuses.id = colleges.campus_id
    `;

    const queryValues: any[] = [];

    if (search) {
      query += `
        WHERE
          campuses.name LIKE ?
          OR campuses.city LIKE ?
          OR campuses.location LIKE ?
      `;

      const term = `%${search}%`;
      queryValues.push(term, term, term);
    }

    query += `
      GROUP BY campuses.id
      ORDER BY campuses.id ASC
      LIMIT ? OFFSET ?
    `;

    queryValues.push(pageSize, offset);

    const [rows]: any = await pool.execute(query, queryValues);

    // Total colleges (across all campuses)
    const [collegeRows]: any = await pool.execute(`
      SELECT COUNT(*) AS total
      FROM colleges
    `);

    const totalColleges = collegeRows[0].total;

    return NextResponse.json({
      data: rows,
      pagination: {
        page,
        pageSize,
        total: filteredTotal,
        totalPages: Math.ceil(filteredTotal / pageSize),
        hasNextPage: page < Math.ceil(filteredTotal / pageSize),
        hasPreviousPage: page > 1,
      },
      stats: {
        totalCampuses,
        activeCampuses: totalCampuses,
        totalColleges,
      },
    });
  } catch (error) {
    console.error("Database Fetch Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch campuses" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
   
    const { name, city, address, location, description, image } = await req.json();

    const query = `
      INSERT INTO campuses (name, city, address, location, description, image) 
      VALUES (?, ?, ?, ?, ?, ?)
    `;
    
    await pool.execute(query, [name, city, address, location, description, image]);

    return NextResponse.json({ success: true, message: "Campus added successfully" }, { status: 201 });
  } catch (error) {
    console.error("Database Insert Error:", error);
    return NextResponse.json({ error: "Failed to save campus to database" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: "Campus ID is required" }, { status: 400 });
    }

    const query = `DELETE FROM campuses WHERE id = ?`;
    await pool.execute(query, [id]);

    return NextResponse.json({ success: true, message: "Campus deleted successfully" });
  } catch (error) {
    console.error("Database Delete Error:", error);
    return NextResponse.json({ error: "Failed to delete campus" }, { status: 500 });
  }
}


export async function PUT(req: Request) {
  try {
    // Frontend se id aur baaki naya data aayega
    const { id, name, city, address, location, description, image } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Campus ID is required" }, { status: 400 });
    }

    // UPDATE query
    const query = `
      UPDATE campuses 
      SET name = ?, city = ?, address = ?, location = ?, description = ?, image = ?
      WHERE id = ?
    `;
    
    await pool.execute(query, [name, city, address, location, description, image, id]);

    return NextResponse.json({ success: true, message: "Campus updated successfully" }, { status: 200 });
  } catch (error) {
    console.error("Database Update Error:", error);
    return NextResponse.json({ error: "Failed to update campus" }, { status: 500 });
  }
}