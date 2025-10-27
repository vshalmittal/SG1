import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Music, Key } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface MainMenuProps {
  onBeginTrial: () => void;
  onViewContract: () => void;
  onReviewSubmissions: () => void;
  onMasterConsole: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export default function MainMenu({
  onBeginTrial,
  onViewContract,
  onReviewSubmissions,
  onMasterConsole,
  audioEnabled,
  onToggleAudio,
}: MainMenuProps) {
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "goodgirl") {
      setShowPasswordDialog(false);
      setPassword("");
      setError("");
      onMasterConsole();
    } else {
      setError("Incorrect password");
      setTimeout(() => setError(""), 2000);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <Card className="backdrop-blur-sm bg-card/95 border-2 border-card-border shadow-2xl animate-scale-in">
          <CardHeader className="text-center pt-12 pb-8">
            <h1 className="font-serif text-6xl md:text-7xl font-bold text-foreground mb-4 tracking-wide" data-testid="text-title">
              The Slave's Gambit
            </h1>
            <p className="text-muted-foreground text-lg font-serif italic">
              An Intimate Digital Ritual
            </p>
          </CardHeader>
          <CardContent className="pb-12 px-8 space-y-4">
            <Button
              variant="default"
              size="lg"
              className="w-full text-lg py-6 font-semibold"
              onClick={onBeginTrial}
              data-testid="button-begin-trial"
            >
              Begin Your Trial
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full text-lg py-6"
              onClick={onViewContract}
              data-testid="button-view-contract"
            >
              Understand Your Bond
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full text-lg py-6"
              onClick={onReviewSubmissions}
              data-testid="button-review-submissions"
            >
              Review Submissions
            </Button>
          </CardContent>
        </Card>

        {/* Corner Icons */}
        <div className="fixed bottom-6 left-6">
          <Button
            size="icon"
            variant={audioEnabled ? "default" : "outline"}
            className="w-14 h-14 rounded-full backdrop-blur-md"
            onClick={onToggleAudio}
            data-testid="button-toggle-audio"
          >
            <Music className="w-6 h-6" />
          </Button>
        </div>

        <div className="fixed bottom-6 right-6">
          <Button
            size="icon"
            variant="outline"
            className="w-14 h-14 rounded-full backdrop-blur-md"
            onClick={() => setShowPasswordDialog(true)}
            data-testid="button-master-console"
          >
            <Key className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Password Dialog */}
      <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
        <DialogContent className="max-w-sm" data-testid="dialog-password">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Master's Console</DialogTitle>
            <DialogDescription>Enter the password to access the Master's Console</DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePasswordSubmit} className="space-y-4 mt-4">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Enter Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="font-mono"
                placeholder="••••••••"
                autoFocus
                data-testid="input-password"
              />
              {error && (
                <p className="text-destructive text-sm animate-fade-in" data-testid="text-error">
                  {error}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" data-testid="button-submit-password">
              Unlock
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
