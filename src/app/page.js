import React from "react";
import Link from "next/link";
import Image from "next/image";
import NewsletterForm from "./components/NewsletterForm";

const upcomingEvents = [
  {
    id: 1,
    title: "Community Solar Garden",
    tag: "Sustainability",
    color: "bg-emerald-100 text-emerald-700",
    description:
      "Help our neighborhood fund a shared solar installation and cut energy costs for every household involved.",
    raised: 18400,
    goal: 25000,
    daysLeft: 12,
  },
  {
    id: 2,
    title: "Indie Game Launch Party",
    tag: "Gaming",
    color: "bg-indigo-100 text-indigo-700",
    description:
      "A launch night for a locally built indie game — demos, tournaments, and a chance to meet the developers.",
    raised: 7200,
    goal: 10000,
    daysLeft: 8,
  },
  {
    id: 3,
    title: "City Hackathon 2026",
    tag: "Technology",
    color: "bg-blue-100 text-blue-700",
    description:
      "48 hours, one theme, hundreds of builders. Fund venues, prizes, and meals for this year's hackathon.",
    raised: 12500,
    goal: 15000,
    daysLeft: 21,
  },
  {
    id: 4,
    title: "Neighborhood Art Walk",
    tag: "Arts",
    color: "bg-purple-100 text-purple-700",
    description:
      "Transform empty storefronts into galleries for a weekend and give local artists a stage to sell their work.",
    raised: 3600,
    goal: 8000,
    daysLeft: 5,
  },
  {
    id: 5,
    title: "Youth Robotics Workshop",
    tag: "Education",
    color: "bg-amber-100 text-amber-700",
    description:
      "A six-week after-school program teaching kids to design, build, and program their own robots.",
    raised: 9800,
    goal: 12000,
    daysLeft: 16,
  },
  {
    id: 6,
    title: "Charity Music Festival",
    tag: "Community",
    color: "bg-rose-100 text-rose-700",
    description:
      "An open-air festival where every ticket funds local food banks and free music workshops for youth.",
    raised: 22100,
    goal: 30000,
    daysLeft: 30,
  },
];

const steps = [
  {
    title: "Create Your Campaign",
    description:
      "Set a goal, tell your story, and publish your event in minutes — no setup fees, no complexity.",
  },
  {
    title: "Rally Your Community",
    description:
      "Share your campaign link and let backers contribute from anywhere with a single click.",
  },
  {
    title: "Track Every Contribution",
    description:
      "Watch funding grow in real time, send updates, and celebrate as milestones are reached.",
  },
];

// Static gallery — snapshots from community service events (no backend).
// Photos: Wikimedia Commons (freely licensed), verified reachable.
const galleryItems = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Food_bank_volunteers_150312-N-NB544-013.jpg/1280px-Food_bank_volunteers_150312-N-NB544-013.jpg",
    title: "Weekend Food Bank Drive",
    tag: "Food Security",
    color: "bg-amber-100 text-amber-700",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Volunteer_Tree_Planting_120802-F-OS776-021.jpg/1280px-Volunteer_Tree_Planting_120802-F-OS776-021.jpg",
    title: "Neighborhood Tree Planting",
    tag: "Environment",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Oregon-beach-cleanup-ocean-blue-project-volunteers.jpg/1280px-Oregon-beach-cleanup-ocean-blue-project-volunteers.jpg",
    title: "Coastal Cleanup Day",
    tag: "Environment",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Blood_Donation_Camp_in_progress_at_Naval_Armament_Depot%2C_Visakhapatnam_%281%29.jpg/1280px-Blood_Donation_Camp_in_progress_at_Naval_Armament_Depot%2C_Visakhapatnam_%281%29.jpg",
    title: "Free Blood Donation Camp",
    tag: "Health & Wellness",
    color: "bg-rose-100 text-rose-700",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/An_Education_Volunteer_with_his_high_school_students_in_the_Philippines.jpg/1280px-An_Education_Volunteer_with_his_high_school_students_in_the_Philippines.jpg",
    title: "After-School Youth Workshop",
    tag: "Education",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/4-4_for_Friends-_Soldiers_from_MK_Air_Base_visit_elderly_care_home_in_Constanta%2C_Romania_%285240035%29.jpg/1280px-4-4_for_Friends-_Soldiers_from_MK_Air_Base_visit_elderly_care_home_in_Constanta%2C_Romania_%285240035%29.jpg",
    title: "Elder Care Home Visits",
    tag: "Community Care",
    color: "bg-purple-100 text-purple-700",
  },
];

const HomePage = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-6 inline-block rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              Crowdfunding + Events
            </span>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Fund the Idea.
              <span className="text-indigo-600"> Fill the Room.</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              CrowdFund brings creators and backers together. Launch a campaign
              for your next big idea, discover upcoming events in your
              community, and turn momentum into results.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/create-event"
                className="rounded-lg bg-indigo-600 px-7 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Start a Campaign →
              </Link>

              <Link
                href="/#upcoming-events"
                className="rounded-lg border border-slate-300 px-7 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Explore Events
              </Link>
            </div>
          </div>

          {/* Highlight Card */}
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 p-8 text-white shadow-xl md:p-10">
            <div className="rounded-2xl bg-white/10 p-8 backdrop-blur-sm">
              <span className="text-sm font-semibold uppercase tracking-wider text-indigo-200">
                The CrowdFund Community
              </span>

              <h2 className="mt-5 text-4xl font-bold leading-tight">
                Ideas
                <br />
                Funded.
                <br />
                Events
                <br />
                Filled.
              </h2>

              <p className="mt-5 leading-relaxed text-indigo-100">
                From neighborhood projects to city-wide festivals — every pledge
                brings a campaign one step closer to its goal.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/20 pt-6">
                <div>
                  <h3 className="text-3xl font-bold">$2.4M+</h3>
                  <p className="mt-1 text-sm text-indigo-200">Raised</p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold">350+</h3>
                  <p className="mt-1 text-sm text-indigo-200">Campaigns</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Service Banner — Social Development theme */}
      <section className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700">
        {/* Decorative shapes */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-emerald-300/20 blur-2xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-16 md:flex-row md:justify-between md:py-20">
          {/* Copy */}
          <div className="max-w-2xl text-center md:text-left">
            <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-emerald-50 backdrop-blur">
              Social Development &amp; Community Service
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Serve Your Community.
              <br className="hidden md:block" />{" "}
              <span className="text-emerald-200">Strengthen Society.</span>
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-emerald-50/90">
              From clean-water drives and food-bank fundraisers to free youth
              workshops and neighborhood clean-ups — every campaign you back on
              CrowdFund builds a fairer, more caring community.
            </p>

            {/* Service focus areas */}
            <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
              {[
                "Food Security",
                "Education",
                "Environment",
                "Health & Wellness",
                "Women & Youth Empowerment",
              ].map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-emerald-50"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <Link
                href="/create-event"
                className="rounded-lg bg-white px-7 py-3 font-semibold text-emerald-700 shadow-lg transition hover:bg-emerald-50"
              >
                Start a Service Campaign →
              </Link>

              <Link
                href="/#upcoming-events"
                className="rounded-lg border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Join a Volunteer Event
              </Link>
            </div>
          </div>

          {/* Impact stats — glass card */}
          <div className="w-full max-w-sm rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md md:w-auto">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-100">
              Our Community Impact
            </h3>

            <div className="mt-6 space-y-5">
              {[
                { value: "1,200+", label: "Volunteers mobilized" },
                { value: "320", label: "Service projects funded" },
                { value: "45", label: "Communities served" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-8 border-b border-white/15 pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-3xl font-extrabold text-white">
                    {stat.value}
                  </span>
                  <span className="text-right text-sm text-emerald-100">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-emerald-100/80">
              Every pledge is tracked, every project reported back to its
              neighborhood — transparency that keeps communities coming
              together.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="upcoming-events" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Don&rsquo;t Miss Out
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Upcoming Events
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Fresh campaigns looking for backers right now. Find one you
              believe in and help push it over the finish line.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => {
              const percent = Math.min(
                100,
                Math.round((event.raised / event.goal) * 100),
              );

              return (
                <div
                  key={event.id}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${event.color}`}
                    >
                      {event.tag}
                    </span>

                    <span className="text-xs font-semibold text-slate-500">
                      {event.daysLeft} days left
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900">
                    {event.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    {event.description}
                  </p>

                  <div className="mt-5">
                    <div className="mb-2 flex items-baseline justify-between text-sm">
                      <span className="font-semibold text-slate-800">
                        ${event.raised.toLocaleString()}
                        <span className="ml-1 font-normal text-slate-400">
                          raised
                        </span>
                      </span>

                      <span className="text-slate-400">
                        of ${event.goal.toLocaleString()}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{ width: `${percent}%` }}
                      />
                    </div>

                    <p className="mt-2 text-xs text-slate-400">
                      {percent}% funded
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <span className="inline-block text-sm font-semibold text-indigo-600 transition group-hover:translate-x-1">
                      Back this event →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Service Gallery — static photo showcase */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              From the Field
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Community Service in Action
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Moments from our volunteers on the ground — snapshots of the food
              drives, cleanups, workshops, and visits that keep neighborhoods
              connected.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <figure
                key={item.src}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Caption — always visible, lifts on hover */}
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent p-5 pt-14">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${item.color}`}
                  >
                    {item.tag}
                  </span>

                  <p className="mt-2 text-sm font-semibold text-white md:text-base">
                    {item.title}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Simple by Design
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            How CrowdFund Works
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl font-bold text-indigo-600">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-800">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-50 to-purple-50 p-10 text-center md:p-16">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Your Idea Deserves a Crowd
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
            Ready to Launch Your
            <br />
            Next Big Idea?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-600">
            Create a campaign, invite your community, and watch the support
            roll in. It only takes a few minutes to get started.
          </p>

          <Link
            href="/create-event"
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Start a Campaign →
          </Link>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800">
        {/* Decorative shapes */}
        <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-28 right-0 h-72 w-72 rounded-full bg-violet-400/20 blur-2xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
          {/* Copy */}
          <div>
            <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-indigo-50">
              Newsletter
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-4xl">
              Community Stories, Straight to Your Inbox
            </h2>

            <p className="mt-4 max-w-xl leading-relaxed text-indigo-100">
              Join thousands of neighbors who get our monthly digest — funding
              milestones, new community service events near you, and volunteer
              stories from the field.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Impact reports on every campaign you back",
                "Early access to new community service events",
                "Volunteer spotlights from the neighborhood",
              ].map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-3 text-sm text-indigo-50"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white">
                    ✓
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe card */}
          <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-md md:p-10">
            <h3 className="text-xl font-bold text-white">
              Subscribe to our newsletter
            </h3>

            <p className="mt-2 text-sm text-indigo-100">
              Fresh updates from the CrowdFund community, once a month.
            </p>

            <NewsletterForm />
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
