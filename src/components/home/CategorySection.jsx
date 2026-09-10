import {
  GraduationCap,
  School,
  Briefcase,
  Building2,
  CalendarDays,
  Landmark,
  Flag,
} from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Scholarships",
    description: "Fully funded and partially funded scholarships worldwide.",
    icon: GraduationCap,
    color: "bg-blue-500",
    link: "/scholarships",
  },
  {
    title: "Admissions",
    description: "Bachelor's, Master's and PhD admissions.",
    icon: School,
    color: "bg-green-500",
    link: "/admissions",
  },
  {
    title: "Internships",
    description: "Paid and unpaid internships for students.",
    icon: Briefcase,
    color: "bg-purple-500",
    link: "/internships",
  },
  {
    title: "Jobs",
    description: "Graduate and entry-level jobs.",
    icon: Building2,
    color: "bg-orange-500",
    link: "/jobs",
  },
  {
    title: "Events",
    description: "Conferences, workshops and competitions.",
    icon: CalendarDays,
    color: "bg-pink-500",
    link: "/events",
  },
  {
    title: "Fellowships",
    description: "Research and leadership programmes worldwide.",
    icon: GraduationCap,
    color: "bg-cyan-500",
    link: "/fellowships",
  },
  {
    title: "Government Jobs",
    description: "National & provincial public service commissions worldwide.",
    icon: Landmark,
    color: "bg-indigo-600",
    link: "/government-jobs",
  },
  {
    title: "Pakistan Jobs",
    description: "BPSC, PPSC and other Pakistani government vacancies.",
    icon: Flag,
    color: "bg-emerald-600",
    link: "/pakistan-jobs",
  },
];

export default function CategorySection() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-slate-900">
            Explore Categories
          </h2>

          <p className="mt-3 text-slate-600">
            Browse opportunities by category.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.title}
                to={category.link}
                className="group rounded-2xl bg-white p-8 shadow transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${category.color} text-white`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-bold">
                  {category.title}
                </h3>

                <p className="mt-3 text-slate-500">
                  {category.description}
                </p>

                <div className="mt-6 font-semibold text-blue-600">
                  Explore →
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
