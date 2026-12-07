import React from "react";
import Link from "next/link";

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
    </main>
  );
};

export default HomePage;
