import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CategoryCard({
  title,
  description,
  icon,
  link,
  color,
}) {
  return (
    <Link
      to={link}
      className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
    >
      <div
        className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${color}`}
      >
        {icon}
      </div>

      <h3 className="font-poppins text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-500">
        {description}
      </p>

      <div className="mt-6 flex items-center gap-2 font-medium text-blue-600">
        Explore

        <ArrowRight
          size={18}
          className="transition group-hover:translate-x-2"
        />
      </div>
    </Link>
  );
}