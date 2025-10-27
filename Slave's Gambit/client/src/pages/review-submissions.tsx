import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import type { Submission } from "@shared/schema";

interface ReviewSubmissionsProps {
  submissions: Submission[];
  trialNames: string[];
  onGrantRewards: (submissionIds: string[]) => void;
  onBack: () => void;
}

export default function ReviewSubmissions({
  submissions,
  trialNames,
  onGrantRewards,
  onBack,
}: ReviewSubmissionsProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const handleToggle = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    if (selectedIds.size === submissions.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(submissions.map((s) => s.id)));
    }
  };

  const handleGrant = () => {
    onGrantRewards(Array.from(selectedIds));
  };

  return (
    <div className="min-h-screen w-full bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={onBack} data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          {submissions.length > 0 && (
            <Button
              variant="outline"
              onClick={handleSelectAll}
              data-testid="button-select-all"
            >
              {selectedIds.size === submissions.length ? "Deselect All" : "Select All"}
            </Button>
          )}
        </div>

        <Card className="backdrop-blur-sm bg-card/95 border-2 border-card-border shadow-2xl">
          <CardHeader>
            <CardTitle className="font-serif text-4xl" data-testid="text-review-title">
              Master's Judgement
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Review your Slave's submissions and grant rewards
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {submissions.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg" data-testid="text-no-submissions">
                  No submissions yet. The Slave must complete their journey first.
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                  {submissions.map((submission, idx) => (
                    <Card
                      key={submission.id}
                      className={`p-6 transition-all ${
                        selectedIds.has(submission.id)
                          ? "border-primary border-2 bg-primary/5"
                          : "border-card-border"
                      }`}
                    >
                      <div className="flex gap-4">
                        <div className="pt-1">
                          <Checkbox
                            id={submission.id}
                            checked={selectedIds.has(submission.id)}
                            onCheckedChange={() => handleToggle(submission.id)}
                            className="w-6 h-6"
                            data-testid={`checkbox-submission-${idx}`}
                          />
                        </div>
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <Badge variant="outline" className="mb-2">
                                {trialNames[submission.levelIndex]} - Stop {submission.taskIndex + 1}
                              </Badge>
                              <h4 className="font-semibold text-lg text-foreground">
                                Task
                              </h4>
                              <p className="text-foreground/80 mt-1 leading-relaxed">
                                {submission.task}
                              </p>
                            </div>
                            <div className="flex flex-col items-center gap-1 min-w-20">
                              <span className="text-3xl font-bold text-primary">
                                {submission.rating}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                / 10
                              </span>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-base text-foreground mb-1">
                              Petition for Reward
                            </h4>
                            <p className="text-foreground/80 leading-relaxed italic">
                              "{submission.petition}"
                            </p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="pt-6 border-t border-border">
                  <div className="flex items-center justify-between">
                    <p className="text-muted-foreground">
                      {selectedIds.size} of {submissions.length} rewards selected
                    </p>
                    <Button
                      size="lg"
                      onClick={handleGrant}
                      disabled={selectedIds.size === 0}
                      className="min-w-48"
                      data-testid="button-grant-rewards"
                    >
                      Grant Selected Rewards
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: hsl(var(--muted) / 0.3);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: hsl(var(--primary) / 0.5);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: hsl(var(--primary) / 0.7);
        }
      `}</style>
    </div>
  );
}
