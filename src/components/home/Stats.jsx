import scholarships from "../../data/scholarships.json";
import admissions from "../../data/admissions.json";
import internships from "../../data/internships.json";
import jobs from "../../data/jobs.json";
import events from "../../data/events.json";

export default function Stats() {

  const total =
    scholarships.length +
    admissions.length +
    internships.length +
    jobs.length +
    events.length;

  const cards = [
    {
      title: "Total Opportunities",
      value: total,
    },
    {
      title: "Scholarships",
      value: scholarships.length,
    },
    {
      title: "Admissions",
      value: admissions.length,
    },
    {
      title: "Jobs",
      value: jobs.length,
    },
  ];

  return (

    <section className="bg-white py-20">

      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">

        {cards.map((card) => (

          <div
            key={card.title}
            className="rounded-3xl bg-slate-50 p-10 text-center shadow-sm"
          >

            <h2 className="text-5xl font-black text-blue-600">

              {card.value}

            </h2>

            <p className="mt-3 text-slate-600">

              {card.title}

            </p>

          </div>

        ))}

      </div>

    </section>

  );

}