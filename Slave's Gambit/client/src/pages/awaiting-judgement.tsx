import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Hourglass } from "lucide-react";

interface AwaitingJudgementProps {
  onBack: () => void;
}

export default function AwaitingJudgement({ onBack }: AwaitingJudgementProps) {
  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Card className="backdrop-blur-sm bg-card/95 border-2 border-card-border shadow-2xl animate-scale-in">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-6">
              <Hourglass className="w-24 h-24 text-primary animate-pulse" />
            </div>
            <CardTitle className="font-serif text-5xl font-bold text-foreground mb-4" data-testid="text-awaiting-title">
              Awaiting Judgement
            </CardTitle>
          </CardHeader>
          <CardContent className="px-8 pb-12 text-center space-y-6">
            <p className="text-xl text-foreground/90 leading-relaxed font-serif italic">
              You have completed your journey through the Crimson Jungle of Pleasure.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Your performance and petitions have been recorded. Now, you must await your Master's judgement.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Your Master will review each submission and decide which rewards to grant. Return to this place when summoned.
            </p>

            <div className="pt-8">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-12"
                onClick={onBack}
                data-testid="button-back-to-menu"
              >
                Back to Main Menu
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
