import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import StatCard from "@/components/StatCard";

async function getSubmissionCount() {
  const count = await prisma.submission.count();
  return count;
}

async function getTodayCount() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const count = await prisma.submission.count({
    where: {
      createdAt: {
        gte: today,
      },
    },
  });
  return count;
}

async function getTopSubject() {
  const submissions = await prisma.submission.findMany({
    select: { subject: true },
  });

  const subjectCounts = submissions.reduce((acc, sub) => {
    acc[sub.subject] = (acc[sub.subject] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topSubject = Object.entries(subjectCounts).sort((a, b) => b[1] - a[1])[0];
  return topSubject ? topSubject[0] : "N/A";
}

async function getLatestSender() {
  const latest = await prisma.submission.findFirst({
    orderBy: { createdAt: "desc" },
    select: { name: true },
  });
  return latest?.name || "N/A";
}

function AnimatedCounter({ target }: { target: number }) {
  return (
    <Suspense fallback={<span className="text-3xl font-bold text-gray-900">0</span>}>
      <span className="text-3xl font-bold text-gray-900">{target}</span>
    </Suspense>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-purple-50 via-white to-coral-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-gray-900 mb-6 animate-fade-in">
            Empowering Women to
            <span className="block bg-gradient-to-r from-purple-600 to-coral-500 bg-clip-text text-transparent">
              Achieve Their Dreams
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8 animate-slide-up">
            She Can Foundation is dedicated to providing education, mentorship, and resources
            to help women reach their full potential.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <a
              href="#contact"
              className="btn-primary text-center"
            >
              Get Involved
            </a>
            <a
              href="#about"
              className="btn-secondary text-center"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Suspense fallback={<StatCard title="Total Messages" value="..." icon="📧" color="purple" />}>
              <TotalMessagesCard />
            </Suspense>
            <Suspense fallback={<StatCard title="Today's Messages" value="..." icon="📅" color="coral" />}>
              <TodayMessagesCard />
            </Suspense>
            <Suspense fallback={<StatCard title="Top Subject" value="..." icon="🎯" color="purple" />}>
              <TopSubjectCard />
            </Suspense>
            <Suspense fallback={<StatCard title="Latest Sender" value="..." icon="👤" color="coral" />}>
              <LatestSenderCard />
            </Suspense>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-gray-900 text-center mb-12">
            What We Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-3xl mb-6">
                📚
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Education</h3>
              <p className="text-gray-600">
                Providing educational resources and scholarships to help women pursue their academic goals.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-coral-500 to-coral-600 rounded-2xl flex items-center justify-center text-white text-3xl mb-6">
                👥
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mentorship</h3>
              <p className="text-gray-600">
                Connecting women with experienced mentors who guide them through their career journeys.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-coral-500 rounded-2xl flex items-center justify-center text-white text-3xl mb-6">
                🤝
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Community</h3>
              <p className="text-gray-600">
                Building a supportive community where women can network, share experiences, and grow together.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-12">
            Success Stories
          </h2>
          <div className="bg-gradient-to-br from-purple-50 to-coral-50 rounded-2xl p-8 md:p-12">
            <svg
              className="w-12 h-12 text-purple-300 mx-auto mb-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-xl text-gray-700 mb-6 italic">
              "She Can Foundation changed my life. Through their mentorship program, I gained the confidence
              and skills to start my own business. I'm now empowering other women in my community."
            </p>
            <p className="font-bold text-gray-900">Priya Sharma</p>
            <p className="text-gray-600">Entrepreneur & Mentor, Mumbai</p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-gray-900 text-center mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Have questions or want to get involved? Fill out the form below and we'll get back to you soon.
          </p>
          <ContactForm />
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-serif font-bold mb-4">She Can Foundation</h3>
              <p className="text-gray-400">
                Empowering women to achieve their dreams through education, mentorship, and community support.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>contact@shecanfoundation.in</li>
                <li>+91 98765 43210</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} She Can Foundation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

async function TotalMessagesCard() {
  const count = await getSubmissionCount();
  return <StatCard title="Total Messages" value={count} icon="📧" color="purple" />;
}

async function TodayMessagesCard() {
  const count = await getTodayCount();
  return <StatCard title="Today's Messages" value={count} icon="📅" color="coral" />;
}

async function TopSubjectCard() {
  const subject = await getTopSubject();
  return <StatCard title="Top Subject" value={subject} icon="🎯" color="purple" />;
}

async function LatestSenderCard() {
  const name = await getLatestSender();
  return <StatCard title="Latest Sender" value={name} icon="👤" color="coral" />;
}
