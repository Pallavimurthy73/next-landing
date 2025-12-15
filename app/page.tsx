// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <p className="text-sm font-semibold text-sky-400 mb-3">
            Sammnunat LLC · Web Development Internship
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Build and deploy a modern landing page with Next.js
          </h1>
          <p className="text-slate-300 mb-6">
            This assignment showcases your ability to design a responsive,
            production-ready landing page using React / Next.js and deploy it
            on a free hosting platform.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="#apply"
              className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition"
            >
              View submission details
            </Link>
            <Link
              href="#about"
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold hover:border-slate-300 transition"
            >
              Learn more
            </Link>
          </div>
        </div>

        <div className="flex-1">
          <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-xl">
            <p className="text-xs font-mono text-slate-400 mb-2">
              next-landing/app/page.tsx
            </p>
            <div className="rounded-2xl bg-slate-950 p-4 text-xs font-mono text-slate-200 space-y-2">
              <p>npm run dev</p>
              <p>// Edit this page to implement the assignment.</p>
              <p>// Deploy the site and share the live URL + GitHub repo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-t border-slate-800 bg-slate-950/60"
      >
        <div className="max-w-5xl mx-auto px-4 py-16 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold mb-3">
              About this assignment
            </h2>
            <p className="text-slate-300 mb-3">
              Sammnunat LLC asks you to design and develop a landing page using
              React.js or Next.js and deploy it on any free hosting service.
              The goal is to demonstrate your front-end skills, project
              structure, and basic deployment workflow.
            </p>
            <p className="text-slate-300">
              You are free to choose the theme of the landing page (product,
              service, portfolio, etc.). Focus on clarity, visual hierarchy, and
              a smooth responsive layout.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">What reviewers look for</h3>
            <ul className="list-disc list-inside text-slate-300 space-y-1">
              <li>Clean, consistent UI with readable typography.</li>
              <li>Responsive design that works on mobile, tablet, and desktop.</li>
              <li>Logical project structure and clear components.</li>
              <li>Working live deployment link without console errors.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Suggested sections */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Suggested sections for your landing page
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            <h3 className="mb-2 text-lg font-semibold">Hero section</h3>
            <p className="text-sm text-slate-300">
              A strong headline, short subheading, and a primary call-to-action
              button such as “Get Started”, “Join Now”, or “Contact Us”.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            <h3 className="mb-2 text-lg font-semibold">Features / Details</h3>
            <p className="text-sm text-slate-300">
              Explain the main features, benefits, or details using cards or a
              simple grid layout so visitors can scan quickly.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-5">
            <h3 className="mb-2 text-lg font-semibold">About &amp; Contact</h3>
            <p className="text-sm text-slate-300">
              Share a short “About” section and provide a clear way to contact
              you, such as an email, button, or link to your LinkedIn profile.
            </p>
          </div>
        </div>
      </section>

      {/* Personal section */}
      <section className="border-t border-slate-800 bg-slate-950/70">
        <div className="max-w-4xl mx-auto px-4 py-16 grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-3">About Pallavimurthy73</h2>
            <p className="text-slate-300 mb-3">
              I am a web development enthusiast who enjoys building modern
              interfaces with React and Next.js, focusing on clean code and
              smooth user experience.
            </p>
            <p className="text-slate-300">
              This landing page is created as part of the Sammnunat LLC Web
              Development internship assignment to demonstrate design,
              responsiveness, and deployment skills.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 space-y-3">
            <h3 className="text-lg font-semibold">Tech stack used</h3>
            <ul className="list-disc list-inside text-slate-300 text-sm space-y-1">
              <li>Next.js (App Router) with React components.</li>
              <li>TypeScript and Tailwind CSS for styling.</li>
              <li>Deployed to a free hosting provider like Vercel.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Apply / Contact */}
      <section
        id="apply"
        className="border-t border-slate-800 bg-slate-950/80"
      >
        <div className="max-w-3xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Submission &amp; deployment
          </h2>
          <p className="text-slate-300 mb-6">
            After finalizing the landing page, build and deploy it on a free
            hosting platform (for example, Vercel or Netlify). Then submit the
            live URL along with the public GitHub repository link as required in
            the internship instructions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="https://vercel.com"
              target="_blank"
              className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition"
            >
              Deploy on Vercel
            </Link>
            <Link
              href="https://github.com"
              target="_blank"
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold hover:border-slate-300 transition"
            >
              View code on GitHub
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/90">
        <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>Sammnunat LLC · Web Development Internship Assignment</p>
          <p>
            Built by Pallavimurthy73 · Deployed from{" "}
            <span className="font-mono">next-landing</span>
          </p>
        </div>
      </footer>
    </main>
  );
}
