import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift, Sparkles } from "lucide-react";
import type { Submission } from "@shared/schema";

interface WinningsProps {
  grantedRewards: Submission[];
  onBack: () => void;
}

export default function Winnings({ grantedRewards, onBack }: WinningsProps) {
  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <Card className="backdrop-blur-sm bg-card/95 border-2 border-accent/50 shadow-2xl animate-scale-in">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <div className="relative">
                <Gift className="w-20 h-20 text-accent" />
                <Sparkles className="w-8 h-8 text-accent absolute -top-2 -right-2 animate-pulse" />
              </div>
            </div>
            <CardTitle className="font-serif text-5xl font-bold text-foreground mb-2" data-testid="text-winnings-title">
              Your Winnings
            </CardTitle>
            <p className="text-muted-foreground text-lg">
              Your Master has granted you these rewards
            </p>
          </CardHeader>
          <CardContent className="px-8 pb-12">
            {grantedRewards.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground text-lg" data-testid="text-no-rewards">
                  Your Master has not granted any rewards at this time.
                </p>
              </div>
            ) : (
              <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                {grantedRewards.map((reward, idx) => (
                  <div
                    key={reward.id}
                    className="bg-accent/10 border-2 border-accent/30 rounded-lg p-6 animate-fade-in"
                    style={{ animationDelay: `${idx * 100}ms` }}
                    data-testid={`reward-${idx}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-lg text-foreground leading-relaxed">
                          {reward.petition}
                        </p>
                        <p className="text-sm text-muted-foreground mt-2">
                          Earned with a performance rating of {reward.rating}/10
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-border">
              <Button
                variant="outline"
                size="lg"
                className="w-full text-lg"
                onClick={onBack}
                data-testid="button-back-to-menu"
              >
                Back to Main Menu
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
          background: hsl(var(--accent) / 0.6);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: hsl(var(--accent) / 0.8);
        }
      `}</style>
    </div>
  );
}
