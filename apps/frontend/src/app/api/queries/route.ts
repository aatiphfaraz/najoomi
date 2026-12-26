import { notifyNewQuery } from "@/app/lib/founder-notify";
import { getMongoDb } from "@/app/lib/mongo";
import { isAdmin, unauthorized } from "@/app/lib/admin-auth";
import { NextRequest, NextResponse } from "next/server";

export interface Query {
  phone: string;
  query: string;
  timestamp: string;
  pageUrl: string;
  createdAt?: Date;
}

/** GET /api/queries - the chat questions visitors have sent, newest first. Admin only: it contains phone numbers. */
export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  try {
    const db = await getMongoDb();
    const docs = await db.collection<Query>("queries").find({}).sort({ createdAt: -1, timestamp: -1 }).limit(500).toArray();
    const queries = docs.map((doc) => ({
      id: doc._id.toString(),
      phone: doc.phone,
      query: doc.query,
      pageUrl: doc.pageUrl || "",
      createdAt: (doc.createdAt ? new Date(doc.createdAt) : new Date(doc.timestamp)).toISOString(),
    }));
    return NextResponse.json({ queries });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const db = await getMongoDb();
    const collection = db.collection<Query>("queries");
    const body = await req.json();

    // Validate required fields
    if (!body || !body.phone || !body.query) {
      return NextResponse.json(
        { error: "Missing required fields: phone and query are required." },
        { status: 400 }
      );
    }

    // Create query document
    const queryDoc: Query = {
      phone: body.phone.trim(),
      query: body.query.trim(),
      timestamp: body.timestamp || new Date().toISOString(),
      pageUrl: body.pageUrl || "",
      createdAt: new Date(),
    };

    // Insert into MongoDB
    await collection.insertOne(queryDoc);

    // Email the founders (never throws; awaited so serverless doesn't drop it)
    await notifyNewQuery(queryDoc);

    return NextResponse.json(
      { success: true, message: "Query submitted successfully" },
      { status: 201 }
    );
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
