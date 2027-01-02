"use client";

import { Fragment, useState } from "react";
import { Check, Minus } from "lucide-react";
import { Btn, Choice } from "./kit";

/* What "supabase db push" would do, played with four files. The messages are the ones of the real command. */

type File = { name: string; note: string; folder: boolean; list: boolean; real: boolean; half?: boolean };
type Case = "half" | "newer" | "hand" | "lost";
const f = (name: string, note: string, folder: boolean, list: boolean, real: boolean, half = false): File => ({ name, note, folder, list, real, half });
const OLD = f("1225_leaderboard.sql", "Online for a long time", true, true, true), NEW = f("1230_ip_countries.sql", "Ready, and it has to go out tonight", true, false, false);
const CASES: Record<Case, File[]> = {
  half: [OLD, f("1227_partner_tasks.sql", "Half finished", true, false, false, true), NEW],
  newer: [OLD, f("1227_partner_tasks.sql", "Half finished", true, false, false, true), f("1230_walls.sql", "Went out an hour ago", true, true, true), NEW],
  hand: [OLD, f("1229_badges.sql", "Already typed into the SQL editor by somebody", true, false, true), NEW],
  lost: [OLD, f("1228_hotfix.sql", "A colleague sent it from another computer", false, true, true), NEW],
};
type Say = { bad: boolean; out: string; text: string };

export default function PushDb() {
  const [which, setWhich] = useState<Case>("half"), [files, setFiles] = useState(CASES.half), [say, setSay] = useState<Say | null>(null);
  const start = (c: Case) => { setWhich(c); setFiles(CASES[c]); setSay(null); };
  const end = (next: File[], bad: boolean, out: string, text: string) => { setFiles(next); setSay({ bad, out, text }); };

  const push = (all: boolean) => {
    if (files.some((o) => o.list && !o.folder)) return end(files, true, "Remote migration versions not found in local migrations directory.", "The list on the server names a file that you don't have. Nothing was sent. Get the file first.");
    const wait = files.filter((o) => o.folder && !o.list), last = files.findLastIndex((o) => o.list);
    if (!wait.length) return end(files, false, "Remote database is up to date.", "Folder and list are the same. That is how every evening should end.");
    if (!all && files.some((o, i) => o.folder && !o.list && i < last)) return end(files, true, "Found local migration files to be inserted before the last migration on remote database.", "An older file is waiting, so the command stops. It suggests --include-all, and that would send the half-finished one too.");
    const next = files.map((o) => ({ ...o }));
    for (const o of next) {
      if (!o.folder || o.list) continue;
      if (o.real) return end(next, true, `ERROR: relation "badges" already exists`, "The table is there, but the list doesn't know it. So the command tries to make it a second time and stops.");
      o.list = o.real = true;
    }
    const half = wait.some((o) => o.half);
    end(next, half, `Applying migration ${wait.map((o) => o.name).join("\nApplying migration ")}\nFinished supabase db push.`, half ? "No error at all. And the half-finished file is now in production as well." : "Only what was ready has gone out, and the list knows it.");
  };
  const one = () => {
    const at = files.findIndex((o) => o.name === NEW.name);
    if (files[at].real) return end(files, true, `ERROR: relation "ip_countries" already exists`, "It is there already. A second time is once too often.");
    end(files.map((o, i) => (i === at ? { ...o, real: true } : o)), false, "CREATE TABLE", "The table exists, and nothing else was touched. But the list doesn't know it yet, so the next push would try it again.");
  };
  const repair = () => {
    const open = files.filter((o) => o.folder && o.real && !o.list);
    if (!open.length) return end(files, false, "Nothing to write down.", "Repair only changes the list. It makes no tables and takes none away, so use it for files whose work is already done.");
    end(files.map((o) => (open.includes(o) ? { ...o, list: true } : o)), false, `Repaired migration history: [${open.map((o) => o.name.split("_")[0]).join(" ")}] => applied`, "Now the list says what is true. No SQL was run.");
  };
  const mark = (on: boolean, warn = false) => <span className={`mx-auto grid size-7 place-items-center rounded-full ${on ? (warn ? "bg-[#fdb228] text-[#100e1a]" : "bg-[#cfa8ff] text-[#100e1a]") : "bg-white/[0.07] text-white/35"}`}>{on ? <Check aria-hidden className="size-4" strokeWidth={2.6} /> : <Minus aria-hidden className="size-4" />}<span className="sr-only">{on ? "yes" : "no"}</span></span>;

  return (
    <div>
      <Choice label="The situation" list={[["half", "A half-finished file"], ["newer", "Something newer is online"], ["hand", "Somebody used the SQL editor"], ["lost", "A file is missing here"]]} now={which} set={start} />
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        <div>
          <table className="w-full border-separate border-spacing-y-2 text-start text-[0.92rem]">
            <thead><tr className="text-[0.82rem] leading-tight"><th className="pb-1 text-start font-normal">Migration</th><th className="w-16 font-normal sm:w-24">In your folder</th><th className="w-16 font-normal sm:w-24">On the server&apos;s list</th><th className="w-16 font-normal sm:w-24">Really there</th></tr></thead>
            <tbody>
              {files.map((o) => (
                <tr key={o.name} className={`transition-colors ${o.half && o.real ? "bg-[#fdb228]/15" : "bg-white/[0.06]"}`}>
                  <td className="rounded-s-2xl py-3 ps-4"><span className="block font-mono text-[0.84rem] font-medium wrap-anywhere text-white">{o.name.replace(".sql", "").split("_").map((w, i) => <Fragment key={i}>{i > 0 && <>_<wbr /></>}{w}</Fragment>)}</span><span className="mt-0.5 block text-[0.86rem] leading-snug">{o.note}</span></td>
                  <td>{mark(o.folder)}</td><td>{mark(o.list, o.half)}</td><td className="rounded-e-2xl">{mark(o.real, o.half)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 flex flex-wrap gap-2">
            <Btn main onClick={() => push(false)}>db push</Btn>
            <Btn onClick={() => push(true)}>db push --include-all</Btn>
            <Btn onClick={one}>Send only ip_countries</Btn>
            <Btn onClick={repair}>migration repair</Btn>
            {which === "lost" && <Btn onClick={() => end(files.map((o) => ({ ...o, folder: true })), false, "1 file changed: 1228_hotfix.sql", "The file from the other computer is here now. Folder and list speak of the same things again.")}>git pull</Btn>}
            <Btn onClick={() => start(which)}>Start again</Btn>
          </div>
        </div>
        <div aria-live="polite" className="min-h-56 rounded-3xl bg-black/30 p-5">
          {say ? (
            <div key={say.out + say.text} className="motion-safe:animate-[chapter_0.35s_ease-out]">
              <p className="font-mono text-[0.84rem] leading-relaxed break-words whitespace-pre-wrap" style={{ color: say.bad ? "#fdb228" : "#cfa8ff" }}>{say.out}</p>
              <p className="mt-4 leading-relaxed text-white">{say.text}</p>
            </div>
          ) : <p className="leading-relaxed">Press a command and see what happens to the server. You can break nothing here.</p>}
        </div>
      </div>
    </div>
  );
}
