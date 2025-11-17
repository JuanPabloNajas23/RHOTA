import { useSearchParams } from "react-router";
import { BackButton } from "@/components/back-button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Archive, CheckCircle2 } from "lucide-react";
import { useGetAchievedDataQuery } from "@/hooks/use-workspace";
import { Loader } from "@/components/loader";
import type { Activity, Sprint } from "@/types/app";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface AchievedProject {
  _id: string;
  title: string;
  description?: string;
  tags?: string[];
  createdAt: Date;
  archivedActivities: Activity[];
  archivedSprints: Sprint[];
}

const AchievedData = () => {
  const [searchParams] = useSearchParams();
  const workspaceId = searchParams.get("workspaceId");

  const { data, isLoading } = useGetAchievedDataQuery(workspaceId!) as {
    data: {
      workspace: { _id: string; name: string };
      projects: AchievedProject[];
    };
    isLoading: boolean;
  };


  if (!workspaceId) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon" className="w-16 h-16">
            <CheckCircle2 className="w-8 h-8" />
          </EmptyMedia>
          <EmptyTitle>Select a Workspace</EmptyTitle>
          <EmptyDescription>
            Choose a workspace to view archived data.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <BackButton />
        </EmptyContent>
      </Empty>
    );
  }

  if (isLoading) {
    return <Loader />;
  }

  if (!data?.projects || data.projects.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon" className="w-16 h-16">
            <Archive className="w-8 h-8" />
          </EmptyMedia>
          <EmptyTitle>No Archived Data</EmptyTitle>
          <EmptyDescription>
            This workspace doesn't have any archived sprints or activities yet.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="space-y-6 py-4 px-2 sm:px-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Archived Data</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {data.workspace.name}
          </p>
        </div>
        <BackButton />
      </div>

      <Accordion type="multiple" className="w-full space-y-4">
        {data.projects.map((project) => (
          <AccordionItem
            key={project._id}
            value={project._id}
            className="border rounded-lg px-4"
          >
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center justify-between w-full pr-4">
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <div className="flex gap-2">
                  <Badge variant="outline">
                    {project.archivedSprints.length} sprints
                  </Badge>
                  <Badge variant="outline">
                    {project.archivedActivities.length} activities
                  </Badge>
                </div>
              </div>
            </AccordionTrigger>

            <AccordionContent className="space-y-6 pt-4">
              {/* Archived Sprints */}
              {project.archivedSprints.length > 0 && (
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Archive className="w-4 h-4" />
                    Archived Sprints
                  </h4>
                  <div className="space-y-3">
                    {project.archivedSprints.map((sprint) => (
                      <div
                        key={sprint._id}
                        className="border rounded-lg p-4 bg-muted/30"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                          <h5 className="font-medium">{sprint.sprintName}</h5>
                          <span className="text-xs text-muted-foreground">
                            {sprint.startDay && sprint.finishDay
                              ? `${format(new Date(sprint.startDay), "MMM d")} - ${format(new Date(sprint.finishDay), "MMM d, yyyy")}`
                              : "No dates"}
                          </span>
                        </div>
                        {sprint.sprintGoal && (
                          <p className="text-sm text-muted-foreground mb-2">
                            {sprint.sprintGoal}
                          </p>
                        )}
                        <div className="flex gap-2 text-xs">
                          <Badge variant="outline" className="bg-background">
                            {sprint.activities?.length || 0} activities
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Archived Activities */}
              {project.archivedActivities.length > 0 && (
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Archive className="w-4 h-4" />
                    Archived Activities
                  </h4>
                  <div className="space-y-2">
                    {project.archivedActivities.map((activity) => (
                      <div
                        key={activity._id}
                        className="border rounded-lg p-3 bg-muted/30"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <h5 className="font-medium text-sm">
                              {activity.title}
                            </h5>
                            {activity.description && (
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                {activity.description}
                              </p>
                            )}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {activity.typeOf}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default AchievedData;