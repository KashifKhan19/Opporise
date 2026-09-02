import { Link } from "react-router-dom";
import { Mail, Heart } from "lucide-react";

import { FaFacebook, FaLinkedin, FaGithub } from "react-icons/fa";

const quickLinks = [
  { name: "Scholarships", path: "/scholarships" },
  { name: "Admissions", path: "/admissions" },
  { name: "Internships", path: "/internships" },
  { name: "Jobs", path: "/jobs" },
  { name: "Events", path: "/events" },
  { name: "Fellowships", path: "/fellowships" },
];

const companyLinks = [
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Submit an Opportunity", path: "/submit-opportunity" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms of Use", path: "/terms" },
];

// TODO: replace with your real contact email once set up
const CONTACT_EMAIL = "hello@opporise.example.com";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src="/OpporiseLogo.png" alt="Opporise Logo" className="h-20 w-auto object-contain border border-slate-700 rounded-full" />
              <div>
                <h2 className="font-poppins text-2xl font-bold">Opporise</h2>
                <p className="text-sm text-slate-400">Verified Opportunities</p>
              </div>
            </div>

            <p className="mt-6 leading-7 text-slate-400">
              Helping students discover scholarships, internships, admissions, jobs and events from
              around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 font-semibold">Quick Links</h3>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link key={link.name} to={link.path} className="text-slate-400 transition hover:text-white">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Company / Legal */}
          <div>
            <h3 className="mb-5 font-semibold">Company</h3>
            <div className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <Link key={link.name} to={link.path} className="text-slate-400 transition hover:text-white">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-semibold">Connect</h3>
            <div className="space-y-4">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 text-slate-400 hover:text-white transition">
                <Mail size={18} />
                {CONTACT_EMAIL}
              </a>

              <div className="mt-6 flex gap-4">
                <button className="rounded-xl bg-slate-800 p-3 hover:bg-blue-600">
                  <FaFacebook size={18} />
                </button>
                <button className="rounded-xl bg-slate-800 p-3 hover:bg-blue-600">
                  <FaLinkedin size={18} />
                </button>
                <button className="rounded-xl bg-slate-800 p-3 hover:bg-blue-600">
                  <FaGithub size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-700 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            <p className="text-sm text-slate-400">© {new Date().getFullYear()} Opporise. All rights reserved.</p>
            <p className="flex items-center gap-2 text-sm text-slate-400">
              Made with
              <Heart size={16} className="fill-red-500 text-red-500" />
              for students.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
