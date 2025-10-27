import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowLeft } from "lucide-react";
import type { Contract, ContractSection } from "@shared/schema";

interface ContractViewProps {
  contract: Contract;
  onBack: () => void;
  onAccept: () => void;
}

export default function ContractView({ contract, onBack, onAccept }: ContractViewProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  // Count total checkboxes
  const totalCheckboxes = contract.sections
    .filter((s) => s.type === "checkbox")
    .reduce((acc, s) => acc + (s.items?.length || 0), 0);

  const allChecked = checkedItems.size === totalCheckboxes && totalCheckboxes > 0;

  const handleCheckboxChange = (sectionId: string, itemIndex: number) => {
    const key = `${sectionId}-${itemIndex}`;
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen w-full bg-background p-4">
      <div className="max-w-3xl mx-auto">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={onBack}
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="backdrop-blur-sm bg-card/95 border-2 border-card-border shadow-2xl">
          <CardHeader className="text-center pb-6">
            <CardTitle className="font-serif text-4xl md:text-5xl font-bold" data-testid="text-contract-title">
              Understand Your Bond
            </CardTitle>
          </CardHeader>
          <CardContent className="px-8">
            <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-8 custom-scrollbar">
              {contract.sections.map((section: ContractSection) => (
                <div key={section.id} className="animate-fade-in">
                  {section.type === "paragraph" && (
                    <div>
                      <h3 className="font-serif text-2xl font-semibold mb-3 text-foreground">
                        {section.content.split("\n")[0]}
                      </h3>
                      {section.content.split("\n").slice(1).map((para, idx) => (
                        <p
                          key={idx}
                          className="text-foreground/90 leading-relaxed mb-4 text-base"
                        >
                          {para}
                        </p>
                      ))}
                    </div>
                  )}
                  {section.type === "checkbox" && (
                    <div>
                      <h3 className="font-serif text-xl font-semibold mb-4 text-foreground">
                        {section.content}
                      </h3>
                      <div className="space-y-3 pl-2">
                        {section.items?.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <Checkbox
                              id={`${section.id}-${idx}`}
                              checked={checkedItems.has(`${section.id}-${idx}`)}
                              onCheckedChange={() => handleCheckboxChange(section.id, idx)}
                              className="mt-1"
                              data-testid={`checkbox-item-${section.id}-${idx}`}
                            />
                            <label
                              htmlFor={`${section.id}-${idx}`}
                              className="text-foreground/90 leading-relaxed cursor-pointer select-none"
                            >
                              {item}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <Button
                variant="default"
                size="lg"
                className="w-full text-lg py-6 font-semibold"
                disabled={!allChecked}
                onClick={onAccept}
                data-testid="button-accept-bond"
              >
                I Accept My Bond
              </Button>
            </div>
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
