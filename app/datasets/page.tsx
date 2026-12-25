import type { Metadata } from "next";
import { Suspense } from "react";
import data from "../../data/datasets.json";
import { Project } from "@/types/types";
import ProjectsExplorer, { ProjectsView } from "@/components/ProjectsExplorer";

export const metadata: Metadata = { title: "Datasets" };

const datasets = data as Project[];

export default function DatasetsPage() {
  return (
    <div className="flex flex-col gap-10">
      <header className="enter">
        <h1 className="text-title font-semibold tracking-[-0.02em]">Datasets</h1>
        <p className="mt-3 max-w-[60ch] text-muted-foreground">
          Public datasets I have published, with links to where they are hosted.
        </p>
      </header>

      {/* The static HTML carries the unfiltered view; the URL query applies on hydrate. */}
      <Suspense fallback={<ProjectsView projects={datasets} query="" noun="dataset" />}>
        <ProjectsExplorer projects={datasets} noun="dataset" />
      </Suspense>
    </div>
  );
}
