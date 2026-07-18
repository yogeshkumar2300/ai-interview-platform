import { BrainCircuit, Code2, FileText, BarChart3 } from "lucide-react";

const Branding = () => {
  return (
    <div className="hidden lg:flex flex-col justify-center h-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white px-20">
      <div className="flex items-center gap-4 mb-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
          <BrainCircuit size={30} />
        </div>

        <div>
          <h2 className="text-3xl font-bold">InterviewAI</h2>

          <p className="text-blue-100">Practice • Improve • Get Hired</p>
        </div>
      </div>

      <h1 className="text-5xl font-bold leading-tight">
        AI Interview
        <br />
        Preparation
        <br />
        Platform
      </h1>

      <p className="mt-6 text-lg text-blue-100">
        Prepare smarter. Practice consistently. Perform confidently.
      </p>

      <div className="mt-12 space-y-6">
        <div className="flex items-center gap-4">
          <BrainCircuit size={28} />
          <span className="text-lg">AI Mock Interviews</span>
        </div>

        <div className="flex items-center gap-4">
          <Code2 size={28} />
          <span className="text-lg">Coding Challenges</span>
        </div>

        <div className="flex items-center gap-4">
          <FileText size={28} />
          <span className="text-lg">Resume Analysis</span>
        </div>

        <div className="flex items-center gap-4">
          <BarChart3 size={28} />
          <span className="text-lg">Progress Tracking</span>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-3xl font-bold">12K+</h3>
            <p className="text-blue-100 text-sm">Active Students</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">250+</h3>
            <p className="text-blue-100 text-sm">Hiring Companies</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">98%</h3>
            <p className="text-blue-100 text-sm">Success Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Branding;
