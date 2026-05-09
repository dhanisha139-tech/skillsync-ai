function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-800">

        <h1 className="text-3xl font-bold text-cyan-400">
          SkillSync AI
        </h1>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-xl transition">
          Login
        </button>

      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center px-6 mt-28">

        <h1 className="text-6xl font-bold leading-tight max-w-5xl">
          AI Powered Career &
          <span className="text-cyan-400">
            {" "}Productivity Platform
          </span>
        </h1>

        <p className="text-slate-300 text-xl mt-8 max-w-3xl leading-relaxed">
          Track coding progress, improve productivity,
          analyze resumes, prepare for interviews,
          and become industry ready for top tech companies.
        </p>

        <div className="mt-10 flex gap-5">

          <button className="bg-cyan-500 hover:bg-cyan-600 px-7 py-4 rounded-2xl text-lg transition">
            Get Started
          </button>

          <button className="border border-cyan-400 hover:bg-slate-900 px-7 py-4 rounded-2xl text-lg transition">
            Learn More
          </button>

        </div>

      </div>

      {/* Features Section */}
      <div className="mt-40 px-10 pb-20">

        <h2 className="text-4xl font-bold text-center mb-16">
          Powerful Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-400 transition">

            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              AI Resume Analyzer
            </h3>

            <p className="text-slate-300 leading-relaxed">
              Upload resumes and get AI-powered feedback,
              improvements, and career suggestions instantly.
            </p>

          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-400 transition">

            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Productivity Tracker
            </h3>

            <p className="text-slate-300 leading-relaxed">
              Manage tasks, study schedules,
              coding practice, and monitor progress daily.
            </p>

          </div>

          {/* Card 3 */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-cyan-400 transition">

            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              AI Interview Prep
            </h3>

            <p className="text-slate-300 leading-relaxed">
              Generate technical interview questions
              and prepare for software engineering roles effectively.
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default App