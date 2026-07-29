import {
  GraduationCap,
  School,
  Briefcase,
  Calendar,
  Rocket,
  BookOpen,
} from "lucide-react";

import CategoryCard from "../cards/CategoryCard";

const categories = [
  {
    title: "Scholarships",
    description: "Fully funded and partially funded scholarships worldwide.",
    icon: <GraduationCap className="text-blue-600" size={30} />,
    color: "bg-blue-100",
    link: "/scholarships",
  },

  {
    title: "Admissions",
    description: "BS, MS and PhD admissions from top universities.",
    icon: <School className="text-green-600" size={30} />,
    color: "bg-green-100",
    link: "/admissions",
  },

  {
    title: "Internships",
    description: "Paid internships from international organizations.",
    icon: <Rocket className="text-purple-600" size={30} />,
    color: "bg-purple-100",
    link: "/internships",
  },

  {
    title: "Jobs",
    description: "Graduate and entry-level jobs around the world.",
    icon: <Briefcase className="text-orange-600" size={30} />,
    color: "bg-orange-100",
    link: "/jobs",
  },

  {
    title: "Events",
    description: "Conferences, workshops and competitions.",
    icon: <Calendar className="text-red-600" size={30} />,
    color: "bg-red-100",
    link: "/events",
  },

  {
    title: "Resources",
    description: "CV templates, SOPs, IELTS, GRE and GAT preparation.",
    icon: <BookOpen className="text-cyan-600" size={30} />,
    color: "bg-cyan-100",
    link: "/resources",
  },
];

export default function Categories() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <h2 className="font-poppins text-4xl font-bold text-slate-900">
            Browse by Category
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Everything a student needs in one place. Select a category to
            discover verified opportunities.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {categories.map((category) => (
            <CategoryCard
              key={category.title}
              {...category}
            />
          ))}

        </div>

      </div>
    </section>
  );
}