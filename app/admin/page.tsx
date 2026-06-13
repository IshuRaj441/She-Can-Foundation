import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";
import SubmissionsTable from "@/components/SubmissionsTable";
import StatCard from "@/components/StatCard";

async function getSubmissions() {
  return prisma.submission.findMany({
    orderBy: { createdAt: "desc" },
  });
}

async function getStats() {
  const [total, today, topSubject, latest] = await Promise.all([
    prisma.submission.count(),
    prisma.submission.count({
      where: {
        createdAt: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
        },
      },
    }),
    prisma.submission
      .groupBy({
        by: ["subject"],
        _count: {
          subject: true,
        },
        orderBy: {
          _count: {
            subject: "desc",
          },
        },
        take: 1,
      })
      .then((result) => result[0]?.subject || "N/A"),
    prisma.submission.findFirst({
      orderBy: { createdAt: "desc" },
      select: { name: true },
    }).then((result) => result?.name || "N/A"),
  ]);

  return { total, today, topSubject, latest };
}

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/admin/login");
  }

  const submissions = await getSubmissions();
  const stats = await getStats();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-gray-900">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Manage submissions and view analytics
            </p>
          </div>
          <a
            href="/"
            className="text-purple-600 hover:text-purple-700 transition-colors"
          >
            Back to Home
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Messages" value={stats.total} icon="📧" color="purple" />
          <StatCard title="Today's Messages" value={stats.today} icon="📅" color="coral" />
          <StatCard title="Top Subject" value={stats.topSubject} icon="🎯" color="purple" />
          <StatCard title="Latest Sender" value={stats.latest} icon="👤" color="coral" />
        </div>

        <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
          <SubmissionsTable initialSubmissions={submissions} />
        </Suspense>
      </div>
    </div>
  );
}
