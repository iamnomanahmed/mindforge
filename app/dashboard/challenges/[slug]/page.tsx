import { notFound } from "next/navigation";
import { Sidebar } from "@/components/dashboard/sidebar";
import { ImpulseControlPlayer } from "@/components/challenges/impulse-control-player";
import { prisma } from "@/lib/db";
import { isImpulseControlContent } from "@/lib/game/types";

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const challenge = await prisma.challenge.findUnique({ where: { slug } });
  if (!challenge) notFound();

  return (
    <div className="flex min-h-screen bg-forge-900">
      <Sidebar />
      <main className="flex-1 px-6 py-10 md:px-10">
        {challenge.type === "IMPULSE_CONTROL" && isImpulseControlContent(challenge.content) ? (
          <ImpulseControlPlayer
            challengeId={challenge.id}
            title={challenge.title}
            content={challenge.content}
          />
        ) : (
          <div className="mx-auto max-w-2xl rounded-panel border border-forge-600 bg-forge-800 p-8 text-center rivet">
            <p className="text-parchment">
              This challenge type isn't built yet — only Impulse Control is
              wired up so far.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
