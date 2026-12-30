import { MessagesSquare } from "lucide-react";

export default function Home() {
  return (
    <main className="grid flex-1 place-items-center bg-slate-50 px-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <MessagesSquare
          className="size-14 text-indigo-600"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          University Social Platform
        </h1>
        <p className="text-slate-600">Data Security and Privacy · ITC</p>
      </div>
    </main>
  );
}
