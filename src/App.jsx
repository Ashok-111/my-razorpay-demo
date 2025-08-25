export default function DemoBusinessSite() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Top Bar */}
      <header className="w-full border-b sticky top-0 bg-white/80 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-gray-900 grid place-items-center text-white font-bold">
              F
            </div>
            <div>
              <p className="text-lg font-semibold leading-none">
                FreelanceFlow
              </p>
              <p className="text-xs text-gray-500 leading-none mt-1">
                Prototype by{" "}
                <span className="font-medium">FreelanceFlow Labs</span>
              </p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:text-gray-700">
              About
            </a>
            <a href="#features" className="hover:text-gray-700">
              Features
            </a>
            <a href="#pricing" className="hover:text-gray-700">
              Pricing
            </a>
            <a href="#policies" className="hover:text-gray-700">
              Policies
            </a>
            <a href="#contact" className="hover:text-gray-700">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="px-4 py-2 rounded-xl bg-gray-900 text-white text-sm font-medium shadow"
          >
            Get in touch
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              FreelanceFlow — A Demo Marketplace for Project‑Based Work
            </h1>
            <p className="mt-5 text-lg text-gray-600">
              This is a demonstration website used to validate payment gateway
              onboarding and showcase our upcoming product. No real
              goods/services are sold from this page.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#pricing"
                className="px-5 py-3 rounded-xl bg-gray-900 text-white font-medium shadow"
              >
                View Plans
              </a>
              <a
                href="#about"
                className="px-5 py-3 rounded-xl border font-medium"
              >
                Learn More
              </a>
            </div>
            <ul className="mt-6 text-sm text-gray-500 list-disc pl-5 space-y-1">
              <li>Business Type: Individual / Startup (IT Services)</li>
              <li>Operating Country: India</li>
              <li>Use‑case: Accept client milestone payments (demo)</li>
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl border bg-gray-50 grid place-items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 200 140"
                className="w-3/4 h-3/4"
              >
                <rect
                  x="10"
                  y="20"
                  width="180"
                  height="100"
                  rx="8"
                  fill="#e5e7eb"
                />
                <rect
                  x="20"
                  y="30"
                  width="120"
                  height="12"
                  rx="3"
                  fill="#9ca3af"
                />
                <rect
                  x="20"
                  y="50"
                  width="160"
                  height="10"
                  rx="3"
                  fill="#cbd5e1"
                />
                <rect
                  x="20"
                  y="66"
                  width="140"
                  height="10"
                  rx="3"
                  fill="#cbd5e1"
                />
                <rect
                  x="20"
                  y="82"
                  width="100"
                  height="10"
                  rx="3"
                  fill="#cbd5e1"
                />
                <rect
                  x="20"
                  y="102"
                  width="60"
                  height="12"
                  rx="6"
                  fill="#111827"
                />
              </svg>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              UI preview mock — replace with your screenshots later.
            </p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl font-bold">About the Business</h2>
            <p className="mt-4 text-gray-700">
              FreelanceFlow is an upcoming Indian marketplace connecting clients
              with skilled freelancers for short‑term and milestone‑based
              projects. Our prototype demonstrates listing, booking, and
              escrow‑like payment flows.
            </p>
            <dl className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-white border">
                <dt className="font-semibold">Legal Name</dt>
                <dd>FreelanceFlow Labs (Individual/Proprietor)</dd>
              </div>
              <div className="p-4 rounded-xl bg-white border">
                <dt className="font-semibold">Business Category</dt>
                <dd>IT Services → Marketplaces</dd>
              </div>
              <div className="p-4 rounded-xl bg-white border">
                <dt className="font-semibold">Registered Address</dt>
                <dd>123 Demo Street, Pune, MH 411001, India</dd>
              </div>
              <div className="p-4 rounded-xl bg-white border">
                <dt className="font-semibold">Support Email</dt>
                <dd>
                  <a
                    className="underline"
                    href="mailto:support@freelanceflow.demo"
                  >
                    support@freelanceflow.demo
                  </a>
                </dd>
              </div>
              <div className="p-4 rounded-xl bg-white border">
                <dt className="font-semibold">Support Phone</dt>
                <dd>
                  <a className="underline" href="tel:+919999999999">
                    +91 99999 99999
                  </a>
                </dd>
              </div>
              <div className="p-4 rounded-xl bg-white border">
                <dt className="font-semibold">GST (Optional)</dt>
                <dd>Not registered / NA</dd>
              </div>
            </dl>
          </div>
          <div>
            <h3 className="text-xl font-semibold">What this site is for</h3>
            <ul className="mt-4 space-y-3 text-gray-700 list-disc pl-5">
              <li>
                Demonstrate an informational website with public contact and
                policy pages.
              </li>
              <li>
                Provide a stable URL for payment gateway onboarding (Razorpay
                Live Mode).
              </li>
              <li>
                Showcase non‑functional purchase flows for review purposes.
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-xl border bg-white">
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Note:</span> This prototype does
                not collect live payments. Any payment buttons are placeholders
                and disabled by default.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold">Key Features (Prototype)</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Service Listings",
                desc: "Browse curated freelancer offerings with transparent scopes.",
              },
              {
                title: "Milestone Billing",
                desc: "Break projects into milestones for staged payments.",
              },
              {
                title: "Escrow‑like Flow",
                desc: "Simulated hold‑and‑release logic (demo only).",
              },
              {
                title: "Chat & Briefs",
                desc: "Discuss scope and share briefs securely (mocked).",
              },
              {
                title: "Ratings",
                desc: "Collect reviews after project completion (non‑production).",
              },
              {
                title: "Invoices",
                desc: "Auto‑generated sample invoices for demo orders.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="p-5 border rounded-2xl bg-white shadow-sm"
              >
                <p className="font-semibold">{f.title}</p>
                <p className="mt-2 text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-gray-50 border-y">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold">Sample Plans</h2>
          <p className="mt-2 text-gray-600">
            These plans demonstrate pricing tiers for review. Payments are
            disabled.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Starter",
                price: "₹999",
                perks: ["Single brief", "Basic support", "Sample invoice"],
              },
              {
                name: "Pro",
                price: "₹2,999",
                perks: ["3 milestones", "Priority support", "Sample contract"],
              },
              {
                name: "Business",
                price: "₹6,999",
                perks: [
                  "Unlimited milestones",
                  "Account manager",
                  "Custom quote",
                ],
              },
            ].map((p, i) => (
              <div key={i} className="p-6 border rounded-2xl bg-white shadow">
                <p className="text-lg font-semibold">{p.name}</p>
                <p className="mt-2 text-3xl font-extrabold">
                  {p.price}
                  <span className="text-base font-medium text-gray-500">
                    /demo
                  </span>
                </p>
                <ul className="mt-4 text-sm text-gray-700 space-y-2 list-disc pl-5">
                  {p.perks.map((perk, j) => (
                    <li key={j}>{perk}</li>
                  ))}
                </ul>
                <button
                  disabled
                  className="mt-6 w-full py-3 rounded-xl bg-gray-200 text-gray-500 font-medium cursor-not-allowed"
                >
                  Pay (Disabled)
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section id="policies">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">Policies & Compliance</h2>
            <div className="mt-6 space-y-6">
              <div className="p-5 border rounded-2xl">
                <h3 className="font-semibold">Terms & Conditions</h3>
                <p className="mt-2 text-sm text-gray-700">
                  By accessing this demo site, you acknowledge this is a
                  non‑commercial prototype intended solely for payment gateway
                  verification and product showcasing. No guarantees of service
                  delivery are made from this page.
                </p>
              </div>
              <div className="p-5 border rounded-2xl">
                <h3 className="font-semibold">Privacy Policy</h3>
                <p className="mt-2 text-sm text-gray-700">
                  We do not collect personal data on this page beyond voluntary
                  contact via email/phone. If you contact us, your details are
                  used only for support and will not be shared with third
                  parties.
                </p>
              </div>
              <div className="p-5 border rounded-2xl">
                <h3 className="font-semibold">Refund & Cancellation</h3>
                <p className="mt-2 text-sm text-gray-700">
                  Since payments are disabled, refunds are not applicable on
                  this prototype. In production, refunds/cancellations for
                  unused milestones will follow RBI and card‑network guidelines.
                </p>
              </div>
              <div className="p-5 border rounded-2xl">
                <h3 className="font-semibold">Shipping/Delivery</h3>
                <p className="mt-2 text-sm text-gray-700">
                  Digital services only. Delivery timelines and scope are
                  mutually agreed with clients for each milestone.
                </p>
              </div>
            </div>
          </div>
          <aside className="md:col-span-1">
            <div className="p-5 border rounded-2xl bg-gray-50">
              <h4 className="font-semibold">Razorpay Onboarding Info</h4>
              <ul className="mt-3 text-sm text-gray-700 space-y-2 list-disc pl-5">
                <li>
                  <span className="font-medium">Business Website/App URL:</span>{" "}
                  Use this page URL.
                </li>
                <li>
                  <span className="font-medium">Category:</span> IT Services →
                  Marketplaces
                </li>
                <li>
                  <span className="font-medium">Business Model:</span> Services
                  marketplace (prototype)
                </li>
                <li>
                  <span className="font-medium">Customer Support:</span> Email &
                  phone listed below
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold">Contact & Support</h2>
            <p className="mt-3 text-gray-300">
              Questions or verification requests? Reach us using the details
              below.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-black/30 border border-white/10">
                <p className="font-semibold">Email</p>
                <a
                  className="underline"
                  href="mailto:support@freelanceflow.demo"
                >
                  support@freelanceflow.demo
                </a>
              </div>
              <div className="p-4 rounded-xl bg-black/30 border border-white/10">
                <p className="font-semibold">Phone</p>
                <a className="underline" href="tel:+919999999999">
                  +91 99999 99999
                </a>
              </div>
              <div className="p-4 rounded-xl bg-black/30 border border-white/10">
                <p className="font-semibold">Address</p>
                <p>123 Demo Street, Pune, MH 411001</p>
              </div>
              <div className="p-4 rounded-xl bg-black/30 border border-white/10">
                <p className="font-semibold">Hours</p>
                <p>Mon–Fri, 10:00–18:00 IST</p>
              </div>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-white text-gray-900">
            <h3 className="font-semibold">Quick Message</h3>
            <form
              className="mt-4 grid gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                required
                placeholder="Your name"
                className="px-4 py-3 rounded-xl border"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="px-4 py-3 rounded-xl border"
              />
              <textarea
                required
                placeholder="How can we help?"
                rows={4}
                className="px-4 py-3 rounded-xl border"
              />
              <button
                disabled
                className="px-4 py-3 rounded-xl bg-gray-900 text-white font-medium cursor-not-allowed"
              >
                Send (Disabled in demo)
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-2">
              Form is non‑functional in this prototype.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} FreelanceFlow Labs • All rights
            reserved
          </p>
          <div className="flex items-center gap-4 text-sm">
            <a href="#policies" className="underline">
              Terms
            </a>
            <a href="#policies" className="underline">
              Privacy
            </a>
            <a href="#contact" className="underline">
              Refunds
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
