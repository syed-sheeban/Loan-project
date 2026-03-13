import Navbar from "./Navbar";

function Hero() {
  return (
    <section className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-purple-700 to-purple-500 text-white">

      <Navbar />

      <h1 className="absolute top-32 left-1/2 -translate-x-1/2 text-[180px] font-bold text-white/10 select-none">
        LOANS
      </h1>

      <div className="relative z-10 h-full flex flex-col justify-center pl-20">

        <div className="flex gap-20 mb-10">

          <div>
            <h2 className="text-3xl font-bold">50K+</h2>
            <p className="text-white/70">Loans Managed</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold">10K+</h2>
            <p className="text-white/70">Active Users</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold">₹500Cr+</h2>
            <p className="text-white/70">Loans Tracked</p>
          </div>

        </div>

        <button className="bg-white text-purple-700 px-6 py-3 rounded-full font-semibold w-fit">
          Track Your Loans →
        </button>

        <p className="max-w-md mt-6 text-white/80">
          Manage EMIs, monitor credit score impact, and track all your loans
          in one intelligent financial dashboard.
        </p>

      </div>

    </section>
  );
}

export default Hero;