const signupUrl = "https://techmobiads.trackier.io/";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function JoinNetworkSection() {
  return (
    <section
      aria-labelledby="join-network-heading"
      className="relative overflow-hidden bg-[#edf4ff] px-4 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#87CEFA]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[#022378]/10 blur-3xl"
      />

      <div className="mx-auto w-full max-w-7xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/15 bg-[#071342] text-white shadow-[0_30px_90px_rgba(2,35,120,0.22)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_82%_20%,rgba(135,206,250,0.25),transparent_38%),linear-gradient(125deg,#071342_20%,#022378_68%,#071342)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-16 -z-10 h-48 w-48 rounded-full border border-white/[0.08]"
          />

          <div className="grid items-center gap-8 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:px-14 lg:py-12">
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#b8e4ff] sm:text-xs">
                <span className="h-2 w-2 rounded-full bg-[#39CC00] shadow-[0_0_12px_rgba(57,204,0,0.8)]" />
                A growing performance network
              </p>

              <h2
                id="join-network-heading"
                className="mt-6 text-4xl leading-[1.03] font-extrabold tracking-tight sm:text-5xl lg:text-[56px]"
              >
                Join{" "}
                <span className="text-[#39CC00] drop-shadow-[0_0_24px_rgba(57,204,0,0.25)]">
                  2,000+
                </span>
                <span className="mt-2 block text-[0.72em] leading-tight text-white/90">
                  Advertisers &amp; Publishers
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-6 text-white/70 sm:text-base sm:leading-7">
                Two sides of performance. One connected network built to turn
                great partnerships into measurable growth.
              </p>

              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
                <a
                  href={signupUrl}
                  className="group inline-flex min-h-14 items-center justify-between gap-5 rounded-xl bg-[#39CC00] px-5 py-3.5 text-sm font-bold text-[#071342] shadow-[0_12px_36px_rgba(57,204,0,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#47e10a] hover:shadow-[0_16px_40px_rgba(57,204,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:justify-center sm:px-6"
                >
                  Become an Advertiser
                  <ArrowIcon />
                </a>
                <a
                  href={signupUrl}
                  className="group inline-flex min-h-14 items-center justify-between gap-5 rounded-xl border border-white/30 bg-white/[0.07] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_36px_rgba(7,19,66,0.16)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:justify-center sm:px-6"
                >
                  Become a Publisher
                  <ArrowIcon />
                </a>
              </div>

              <p className="mt-6 text-xs font-medium tracking-wide text-white/45">
                One network. Two ways to grow.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="relative mx-auto aspect-square w-full max-w-[30rem]"
            >
              <svg
                viewBox="0 0 500 500"
                fill="none"
                className="absolute inset-0 h-full w-full"
              >
                <circle cx="250" cy="250" r="196" stroke="white" strokeOpacity=".12" />
                <circle
                  cx="250"
                  cy="250"
                  r="150"
                  stroke="white"
                  strokeOpacity=".16"
                  strokeDasharray="3 9"
                />
                <ellipse
                  cx="250"
                  cy="250"
                  rx="218"
                  ry="88"
                  transform="rotate(-32 250 250)"
                  stroke="#B8E4FF"
                  strokeOpacity=".42"
                />
                <ellipse
                  cx="250"
                  cy="250"
                  rx="218"
                  ry="88"
                  transform="rotate(32 250 250)"
                  stroke="white"
                  strokeOpacity=".2"
                />
                <circle cx="74" cy="150" r="5" fill="#39CC00" />
                <circle cx="420" cy="164" r="5" fill="#87CEFA" />
                <circle cx="394" cy="371" r="5" fill="#39CC00" />
                <circle cx="116" cy="374" r="4" fill="white" fillOpacity=".8" />
              </svg>

              <div className="absolute left-1/2 top-1/2 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-gradient-to-br from-white/20 to-white/[0.04] text-center shadow-[0_0_70px_rgba(135,206,250,0.18)] backdrop-blur-xl sm:h-40 sm:w-40">
                <div>
                  <div className="mx-auto mb-2 flex w-fit items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#39CC00]" />
                    <span className="h-2 w-2 rounded-full bg-[#87CEFA]" />
                    <span className="h-2 w-2 rounded-full bg-white/70" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
                    Connected
                  </p>
                  <p className="mt-1 text-lg font-extrabold tracking-tight sm:text-xl">
                    Growth
                  </p>
                </div>
              </div>

              <div className="absolute right-[2%] top-[17%] rounded-2xl border border-white/25 bg-[#0b2b7c]/75 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-[4%]">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#b8e4ff]">
                  For brands
                </p>
                <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                  Advertisers
                </p>
              </div>
              <div className="absolute bottom-[15%] left-[0%] rounded-2xl border border-white/25 bg-[#0b2b7c]/75 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-[3%]">
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#b8e4ff]">
                  For partners
                </p>
                <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                  Publishers
                </p>
              </div>
              <div className="absolute bottom-[23%] right-[0%] rounded-full border border-white/20 bg-white/[0.08] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-white/80 backdrop-blur-xl sm:right-[2%]">
                Global reach
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
