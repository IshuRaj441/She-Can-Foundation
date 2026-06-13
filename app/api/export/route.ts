import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const submissions = await prisma.submission.findMany({
      orderBy: { createdAt: "desc" },
    });

    const headers = ["ID", "Name", "Email", "Phone", "Subject", "Message", "Timestamp"];
    const csvRows = [
      headers.join(","),
      ...submissions.map((sub) =>
        [
          sub.id,
          `"${sub.name}"`,
          `"${sub.email}"`,
          `"${sub.phone || ""}"`,
          `"${sub.subject}"`,
          `"${sub.message.replace(/"/g, '""')}"`,
          sub.createdAt.toISOString(),
        ].join(",")
      ),
    ];

    const csvContent = csvRows.join("\n");

    return new NextResponse(csvContent, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="submissions.csv"',
      },
    });
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json(
      { error: "Failed to export submissions" },
      { status: 500 }
    );
  }
}
