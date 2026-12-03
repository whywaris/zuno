import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Mail } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-neutral-200">
        <span className="text-xs uppercase font-mono tracking-widest text-neutral-500">
          Reader Inbox
        </span>
        <h1 className="text-3xl font-black tracking-tight text-neutral-900">
          Contact Messages ({messages.length})
        </h1>
      </div>

      {messages.length === 0 ? (
        <div className="bg-white p-12 rounded-xl border border-neutral-200 text-center text-neutral-500 space-y-2">
          <Mail className="w-8 h-8 mx-auto text-neutral-300" />
          <p className="text-sm">No contact form submissions yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="bg-white p-6 rounded-xl border border-neutral-200 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider bg-neutral-100 text-neutral-800 px-2.5 py-1 rounded">
                    {msg.subject}
                  </span>
                  <h2 className="font-bold text-neutral-900 mt-2">
                    {msg.name}{" "}
                    <a
                      href={`mailto:${msg.email}`}
                      className="text-xs font-mono font-normal text-neutral-500 underline ml-1"
                    >
                      {msg.email}
                    </a>
                  </h2>
                </div>
                <span className="text-xs font-mono text-neutral-400">
                  {formatDate(msg.createdAt)}
                </span>
              </div>
              <p className="text-sm text-neutral-700 whitespace-pre-wrap leading-relaxed">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
