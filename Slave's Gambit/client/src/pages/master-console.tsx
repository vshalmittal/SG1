import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Plus, X } from "lucide-react";
import type { Contract, Trials } from "@shared/schema";

interface MasterConsoleProps {
  contract: Contract;
  trials: Trials;
  onSave: (contract: Contract, trials: Trials) => void;
  onBack: () => void;
}

export default function MasterConsole({
  contract,
  trials,
  onSave,
  onBack,
}: MasterConsoleProps) {
  const [localContract, setLocalContract] = useState(contract);
  const [localTrials, setLocalTrials] = useState(trials);

  const addContractSection = (type: "paragraph" | "checkbox") => {
    setLocalContract({
      sections: [
        ...localContract.sections,
        {
          id: `section-${Date.now()}`,
          type,
          content: type === "paragraph" ? "New Section\nContent here..." : "Checklist Title",
          items: type === "checkbox" ? ["Item 1"] : undefined,
        },
      ],
    });
  };

  const removeContractSection = (id: string) => {
    setLocalContract({
      sections: localContract.sections.filter((s) => s.id !== id),
    });
  };

  const updateContractSection = (id: string, updates: Partial<typeof localContract.sections[0]>) => {
    setLocalContract({
      sections: localContract.sections.map((s) =>
        s.id === id ? { ...s, ...updates } : s
      ),
    });
  };

  const addCheckboxItem = (sectionId: string) => {
    setLocalContract({
      sections: localContract.sections.map((s) =>
        s.id === sectionId && s.items
          ? { ...s, items: [...s.items, "New item"] }
          : s
      ),
    });
  };

  const removeCheckboxItem = (sectionId: string, itemIndex: number) => {
    setLocalContract({
      sections: localContract.sections.map((s) =>
        s.id === sectionId && s.items
          ? { ...s, items: s.items.filter((_, i) => i !== itemIndex) }
          : s
      ),
    });
  };

  const updateCheckboxItem = (sectionId: string, itemIndex: number, value: string) => {
    setLocalContract({
      sections: localContract.sections.map((s) =>
        s.id === sectionId && s.items
          ? {
              ...s,
              items: s.items.map((item, i) => (i === itemIndex ? value : item)),
            }
          : s
      ),
    });
  };

  const updateTrialName = (index: number, name: string) => {
    setLocalTrials({
      trials: localTrials.trials.map((t, i) => (i === index ? { ...t, name } : t)),
    });
  };

  const addTask = (trialIndex: number) => {
    setLocalTrials({
      trials: localTrials.trials.map((t, i) =>
        i === trialIndex ? { ...t, tasks: [...t.tasks, "New task"] } : t
      ),
    });
  };

  const removeTask = (trialIndex: number, taskIndex: number) => {
    setLocalTrials({
      trials: localTrials.trials.map((t, i) =>
        i === trialIndex
          ? { ...t, tasks: t.tasks.filter((_, ti) => ti !== taskIndex) }
          : t
      ),
    });
  };

  const updateTask = (trialIndex: number, taskIndex: number, value: string) => {
    setLocalTrials({
      trials: localTrials.trials.map((t, i) =>
        i === trialIndex
          ? {
              ...t,
              tasks: t.tasks.map((task, ti) => (ti === taskIndex ? value : task)),
            }
          : t
      ),
    });
  };

  const handleSave = () => {
    onSave(localContract, localTrials);
  };

  return (
    <div className="min-h-screen w-full bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Button variant="ghost" onClick={onBack} data-testid="button-back">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Main Menu
          </Button>
          <Button onClick={handleSave} size="lg" data-testid="button-save-all">
            Save All Changes
          </Button>
        </div>

        <Card className="backdrop-blur-sm bg-card/95 border-2 border-card-border shadow-2xl">
          <CardHeader>
            <CardTitle className="font-serif text-4xl" data-testid="text-console-title">
              Master's Console
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="contract" className="w-full">
              <TabsList className="w-full grid grid-cols-2 mb-6">
                <TabsTrigger value="contract" data-testid="tab-contract">Edit Contract</TabsTrigger>
                <TabsTrigger value="trials" data-testid="tab-trials">Edit Trials</TabsTrigger>
              </TabsList>

              <TabsContent value="contract" className="space-y-6">
                <div className="flex gap-2 mb-4">
                  <Button
                    variant="outline"
                    onClick={() => addContractSection("paragraph")}
                    data-testid="button-add-paragraph"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Paragraph
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => addContractSection("checkbox")}
                    data-testid="button-add-checklist"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Checklist
                  </Button>
                </div>

                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                  {localContract.sections.map((section, idx) => (
                    <Card key={section.id} className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <Label className="text-sm font-semibold uppercase tracking-wide">
                          {section.type === "paragraph" ? "Paragraph Section" : "Checklist Section"}
                        </Label>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeContractSection(section.id)}
                          data-testid={`button-remove-section-${idx}`}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      {section.type === "paragraph" ? (
                        <Textarea
                          value={section.content}
                          onChange={(e) =>
                            updateContractSection(section.id, { content: e.target.value })
                          }
                          rows={6}
                          className="font-sans"
                          data-testid={`textarea-section-${idx}`}
                        />
                      ) : (
                        <div className="space-y-3">
                          <Input
                            value={section.content}
                            onChange={(e) =>
                              updateContractSection(section.id, { content: e.target.value })
                            }
                            placeholder="Checklist Title"
                            data-testid={`input-checklist-title-${idx}`}
                          />
                          <div className="space-y-2">
                            {section.items?.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex gap-2">
                                <Input
                                  value={item}
                                  onChange={(e) =>
                                    updateCheckboxItem(section.id, itemIdx, e.target.value)
                                  }
                                  data-testid={`input-checkbox-item-${idx}-${itemIdx}`}
                                />
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeCheckboxItem(section.id, itemIdx)}
                                  data-testid={`button-remove-item-${idx}-${itemIdx}`}
                                >
                                  <X className="w-4 h-4" />
                                </Button>
                              </div>
                            ))}
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => addCheckboxItem(section.id)}
                              data-testid={`button-add-item-${idx}`}
                            >
                              <Plus className="w-4 h-4 mr-2" />
                              Add Item
                            </Button>
                          </div>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="trials" className="space-y-8">
                {localTrials.trials.map((trial, trialIdx) => (
                  <Card key={trialIdx} className="p-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor={`trial-${trialIdx}`} className="text-lg font-serif font-semibold">
                          Trial {trialIdx + 1} Name
                        </Label>
                        <Input
                          id={`trial-${trialIdx}`}
                          value={trial.name}
                          onChange={(e) => updateTrialName(trialIdx, e.target.value)}
                          className="text-lg font-serif"
                          data-testid={`input-trial-name-${trialIdx}`}
                        />
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-semibold uppercase tracking-wide">
                            Tasks for Trial {trialIdx + 1}
                          </Label>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => addTask(trialIdx)}
                            data-testid={`button-add-task-${trialIdx}`}
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Add Task
                          </Button>
                        </div>

                        <div className="space-y-3">
                          {trial.tasks.map((task, taskIdx) => (
                            <div key={taskIdx} className="flex gap-2">
                              <Textarea
                                value={task}
                                onChange={(e) => updateTask(trialIdx, taskIdx, e.target.value)}
                                rows={3}
                                placeholder={`Task ${taskIdx + 1}`}
                                data-testid={`textarea-task-${trialIdx}-${taskIdx}`}
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeTask(trialIdx, taskIdx)}
                                data-testid={`button-remove-task-${trialIdx}-${taskIdx}`}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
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
