import type { Metadata } from "next";
import { requireMasterPage } from "@/lib/access/status";
import { requireUserId } from "@/lib/auth/session";
import { getTodayIsoDate } from "@/lib/date";
import { getBoard } from "@/lib/modules/estudos-trabalhos/repository";
import { KanbanBoard } from "@/components/estudos-trabalhos/kanban-board";

export const metadata: Metadata = { title: "Estudos e Trabalhos" };

export default async function EstudosTrabalhosPage() {
  const userId = await requireUserId();
  // Módulo pessoal legado do Life OS — fora do produto SaaS.
  await requireMasterPage(userId);
  const todayIso = getTodayIsoDate();
  const columns = await getBoard(userId);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-[clamp(2.5rem,6vw,3.75rem)] text-foreground">
        Estudos e Trabalhos
      </h1>
      <KanbanBoard initialColumns={columns} todayIso={todayIso} />
    </div>
  );
}
