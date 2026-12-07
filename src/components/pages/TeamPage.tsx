import React from "react";
import { ArrowLeft, User, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useSceneController } from "../../context/SceneController";

const TEAM_MEMBERS = [
  {
    name: "Yashas R",
    role: "Team Member",
    id: "242BCA41",
  },
  {
    name: "Mohammed Zakwan C",
    role: "Team Member",
    id: "242BCA10",
  },
];

const MENTOR = {
  name: "Prasad CN",
  role: "Computer Science department",
};

export const TeamPage: React.FC = () => {
  const { setActiveView } = useSceneController();

  return (
    <div className="flex min-h-screen flex-col bg-[#FCFCFD] text-[#14213D]">
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 pt-5 pb-2 sm:px-10">
        <button
          type="button"
          onClick={() => setActiveView("explainer")}
          className="font-display cursor-pointer text-base font-bold tracking-tight text-[#14213D] transition hover:opacity-75"
        >
          SAKSHI
        </button>

        <button
          type="button"
          onClick={() => setActiveView("explainer")}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#14213D] shadow-2xs transition hover:border-[#2563EB] hover:text-[#2563EB]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to explainer</span>
        </button>
      </div>

      {/* Centered Team Card */}
      <main className="mx-auto flex w-full max-w-[820px] flex-1 flex-col justify-center px-6 py-10 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl border border-slate-200 bg-violet-200 p-8 sm:p-10"
        >
          {/* Team Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <div className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Structured Voice Interviewer
              </div>
              <h1 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#14213D] sm:text-3xl">
                Team-06 · SAKSHI
              </h1>
              <p className="mt-1 text-xs text-[#64748B]">
                Evidence-backed assessments · Human decisions
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
          </div>

          {/* 2 Team Members */}
          <div className="mt-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Team Members
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TEAM_MEMBERS.map((member, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-[#FCFCFD] p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[#0F766E]">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-sm font-bold text-[#14213D]">
                      {member.name}
                    </div>
                    <div className="text-xs text-[#475569]">{member.role}</div>
                    <div className="font-mono-tech text-[11px] text-[#64748B]">
                      {member.id}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mentor */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Mentor
            </div>
            <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-orange-200/80 bg-orange-50/40 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[#EA580C]">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-[#14213D]">
                  {MENTOR.name}
                </div>
                <div className="text-xs text-[#475569]">{MENTOR.role}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
