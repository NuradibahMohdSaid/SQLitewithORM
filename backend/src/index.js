import { drizzle } from "drizzle-orm/d1";
import { eq } from "drizzle-orm";
import { students } from "./schema.js";

// Websites allowed to use this API
const allowedOrigins = [
  "http://localhost:5173",
  "https://student-managementt.web.app",
  "https://student-managementt.firebaseapp.com"
];

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");

    // The browser sends OPTIONS first to ask for permission
    const response =
      request.method === "OPTIONS"
        ? new Response(null, { status: 204 })
        : await handleRequest(request, env);

    if (allowedOrigins.includes(origin)) {
      response.headers.set("Access-Control-Allow-Origin", origin);
      response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
      response.headers.set("Access-Control-Allow-Headers", "Content-Type");
    }

    return response;
  }
};

async function handleRequest(request, env) {
  const db = drizzle(env.DB);
  const url = new URL(request.url);

  // GET: Read all students
  if (request.method === "GET") {
    const data = await db.select().from(students);
    return Response.json(data);
  }

  // POST: Add a student
  if (request.method === "POST") {
    const data = await request.json();

    if (!data.name || !data.email || !data.course) {
      return Response.json(
        { error: "Name, email and course are required" },
        { status: 400 }
      );
    }

    await db.insert(students).values({
      name: data.name,
      email: data.email,
      course: data.course
    });

    return Response.json({ message: "Student added" }, { status: 201 });
  }

  // PUT: Update a student by ID
  if (request.method === "PUT") {
    const id = Number(url.searchParams.get("id"));

    if (!Number.isInteger(id) || id < 1) {
      return Response.json(
        { error: "A valid student ID is required" },
        { status: 400 }
      );
    }

    const data = await request.json();

    if (!data.name || !data.email || !data.course) {
      return Response.json(
        { error: "Name, email and course are required" },
        { status: 400 }
      );
    }

    const updated = await db
      .update(students)
      .set({ name: data.name, email: data.email, course: data.course })
      .where(eq(students.id, id))
      .returning();

    if (updated.length === 0) {
      return Response.json({ error: "Student not found" }, { status: 404 });
    }

    return Response.json({ message: "Student updated" });
  }

  // DELETE: Remove a student by ID
  if (request.method === "DELETE") {
    const id = Number(url.searchParams.get("id"));

    if (!Number.isInteger(id) || id < 1) {
      return Response.json(
        { error: "A valid student ID is required" },
        { status: 400 }
      );
    }

    await db.delete(students).where(eq(students.id, id));
    return Response.json({ message: "Delete request completed" });
  }

  return Response.json({ error: "Method not allowed" }, { status: 405 });
}