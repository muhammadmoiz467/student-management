
import prisma from "@/lib/prisma";

export const runtime = "nodejs";

// GET: Saare students database se read karna
export async function GET() {
  const students = await prisma.student.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return Response.json({
    success: true,
    data: students,
  });
}

// POST: Database mein naya student add karna
export async function POST(request: Request) {
  const body = await request.json();

  const { name, email, phone, course } = body;

  if (!name || !email || !course) {
    return Response.json(
      {
        success: false,
        message: "Name, email and course are required",
      },
      { status: 400 }
    );
  }

  const student = await prisma.student.create({
    data: {
      name,
      email,
      phone: phone || null,
      course,
    },
  });

  return Response.json(
    {
      success: true,
      message: "Student created successfully",
      data: student,
    },
    { status: 201 }
  );
}


// PUT: Existing student ki information update karna
export async function PUT(request: Request) {
  const body = await request.json();

  const { id, name, email, phone, course } = body;

  if (!id || !name || !email || !course) {
    return Response.json(
      {
        success: false,
        message: "ID, name, email and course are required",
      },
      { status: 400 }
    );
  }

  const student = await prisma.student.update({
    where: {
      id: Number(id),
    },
    data: {
      name,
      email,
      phone: phone || null,
      course,
    },
  });

  return Response.json({
    success: true,
    message: "Student updated successfully",
    data: student,
  });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return Response.json(
      { success: false, message: "Valid student ID is required" },
      { status: 400 }
    );
  }

  const student = await prisma.student.delete({
    where: { id },
  });

  return Response.json({
    success: true,
    message: "Student deleted successfully",
    data: student,
  });
}