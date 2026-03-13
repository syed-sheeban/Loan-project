// import Navbar from "./Navbar";

// function Hero() {
//   return (
//     <section className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-purple-700 to-purple-500 text-white">

//       <Navbar />

//       <h1 className="absolute top-32 left-1/2 -translate-x-1/2 text-[180px] font-bold text-white/10 select-none">
//         LOANS
//       </h1>

//       <div className="relative z-10 h-full flex flex-col justify-center pl-20">

//         <div className="flex gap-20 mb-10">

//           <div>
//             <h2 className="text-3xl font-bold">50K+</h2>
//             <p className="text-white/70">Loans Managed</p>
//           </div>

//           <div>
//             <h2 className="text-3xl font-bold">10K+</h2>
//             <p className="text-white/70">Active Users</p>
//           </div>

//           <div>
//             <h2 className="text-3xl font-bold">₹500Cr+</h2>
//             <p className="text-white/70">Loans Tracked</p>
//           </div>

//         </div>

//         <button className="bg-white text-purple-700 px-6 py-3 rounded-full font-semibold w-fit">
//           Track Your Loans →
//         </button>

//         <p className="max-w-md mt-6 text-white/80">
//           Manage EMIs, monitor credit score impact, and track all your loans
//           in one intelligent financial dashboard.
//         </p>

//       </div>

//     </section>
//   );
// }

// export default Hero;




// import Navbar from "./Navbar";

// function Hero() {
//   return (
//     <section className="relative w-screen h-screen overflow-hidden bg-gradient-to-br from-[#7C3AED] via-[#6366F1] to-[#7C3AED] text-[#FFFFFF]">

//       <Navbar />

//       {/* BIG WORD */}
//       <h1 className="absolute top-32 left-1/2 -translate-x-1/2 text-[180px] font-bold text-[#EDE9FE]/20 select-none">
//         LOANS
//       </h1>

//       {/* Hero Content */}
//       <div className="relative z-10 h-full flex flex-col justify-center pl-20">

//         {/* Stats */}
//         <div className="flex gap-20 mb-10">

//           <div>
//             <h2 className="text-3xl font-bold">50K+</h2>
//             <p className="text-[#EDE9FE]">Loans Managed</p>
//           </div>

//           <div>
//             <h2 className="text-3xl font-bold">10K+</h2>
//             <p className="text-[#EDE9FE]">Active Users</p>
//           </div>

//           <div>
//             <h2 className="text-3xl font-bold">₹500Cr+</h2>
//             <p className="text-[#EDE9FE]">Loans Tracked</p>
//           </div>

//         </div>

//         {/* CTA */}
//         <button className="bg-[#FFFFFF] text-[#7C3AED] px-6 py-3 rounded-full font-semibold w-fit">
//           Track Your Loans →
//         </button>

//         {/* Description */}
//         <p className="max-w-md mt-6 text-[#EDE9FE]">
//           Manage EMIs, monitor credit score impact, and track all your loans
//           in one intelligent financial dashboard.
//         </p>

//       </div>

//     </section>
//   );
// }

// export default Hero;



import Navbar from "./Navbar";

function Hero() {
  return (
    <section className="relative w-screen h-screen overflow-hidden text-white">

      {/* Background Image */}
  <div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1621761191319-c6fb62004040j')",
  }}
/>

      {/* Dark Black Overlay */}
    
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-center pl-20">

        {/* Stats */}
        <div className="flex gap-20 mb-10">

          <div>
            <h2 className="text-3xl font-bold">50K+</h2>
            <p className="text-[#EDE9FE]">Loans Managed</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold">10K+</h2>
            <p className="text-[#EDE9FE]">Active Users</p>
          </div>

          <div>
            <h2 className="text-3xl font-bold">₹500Cr+</h2>
            <p className="text-[#EDE9FE]">Loans Tracked</p>
          </div>

        </div>

        {/* CTA */}
        <button className="bg-white text-[#7C3AED] px-6 py-3 rounded-full font-semibold w-fit">
          Track Your Loans →
        </button>

        {/* Description */}
        <p className="max-w-md mt-6 text-[#EDE9FE]">
          Manage EMIs, monitor credit score impact, and track all your loans
          in one intelligent financial dashboard.
        </p>

      </div>

    </section>
  );
}

export default Hero;