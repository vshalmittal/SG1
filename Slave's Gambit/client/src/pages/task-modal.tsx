import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface TaskModalProps {
  open: boolean;
  task: string;
  onSubmit: (rating: number, petition: string) => void;
  onClose: () => void;
}

export default function TaskModal({ open, task, onSubmit, onClose }: TaskModalProps) {
  const [step, setStep] = useState(1);
  const [rating, setRating] = useState(5);
  const [petition, setPetition] = useState("");

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleSubmit = () => {
    onSubmit(rating, petition);
    // Reset for next time
    setStep(1);
    setRating(5);
    setPetition("");
  };

  const handleClose = () => {
    setStep(1);
    setRating(5);
    setPetition("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl backdrop-blur-xl bg-card/95 border-2 border-card-border shadow-2xl" data-testid="dialog-task">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl text-center mb-2">
            The Gambit
          </DialogTitle>
          <DialogDescription className="sr-only">
            Complete your task, rate your performance, and petition for a reward
          </DialogDescription>
          <div className="flex justify-center gap-2 mt-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-3 h-3 rounded-full transition-all ${
                  s === step
                    ? "bg-primary scale-125"
                    : s < step
                    ? "bg-accent"
                    : "bg-muted"
                }`}
              />
            ))}
          </div>
        </DialogHeader>

        <div className="mt-6 min-h-[300px]">
          {/* Step 1: Task Display */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <Label className="text-lg font-serif font-semibold mb-3 block">
                  Your Duty
                </Label>
                <div className="bg-muted/30 rounded-lg p-6 border border-border">
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap text-base" data-testid="text-task">
                    {task}
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm italic text-center">
                Complete your duty, then proceed to rate your performance
              </p>
            </div>
          )}

          {/* Step 2: Rating */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <Label htmlFor="rating" className="text-lg font-serif font-semibold mb-4 block">
                  Rate Your Performance
                </Label>
                <div className="space-y-6">
                  <div className="text-center">
                    <span className="text-6xl font-bold text-primary" data-testid="text-rating-value">
                      {rating}
                    </span>
                    <span className="text-2xl text-muted-foreground"> / 10</span>
                  </div>
                  <Slider
                    id="rating"
                    min={1}
                    max={10}
                    step={1}
                    value={[rating]}
                    onValueChange={(v) => setRating(v[0])}
                    className="w-full"
                    data-testid="slider-rating"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground px-1">
                    <span>Poor</span>
                    <span>Excellent</span>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground text-sm italic text-center">
                Be honest and humble in your self-assessment
              </p>
            </div>
          )}

          {/* Step 3: Petition */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <Label htmlFor="petition" className="text-lg font-serif font-semibold mb-3 block">
                  Petition for Your Reward
                </Label>
                <Textarea
                  id="petition"
                  value={petition}
                  onChange={(e) => setPetition(e.target.value)}
                  rows={8}
                  placeholder="Describe what reward you seek for completing this duty..."
                  className="resize-none"
                  data-testid="textarea-petition"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  {petition.length} characters
                </p>
              </div>
              <p className="text-muted-foreground text-sm italic text-center">
                Submit your petition humbly and await your Master's judgement
              </p>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-border">
          {step < 3 ? (
            <Button
              onClick={handleNext}
              size="lg"
              className="min-w-32"
              data-testid="button-next"
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              size="lg"
              className="min-w-32"
              disabled={!petition.trim()}
              data-testid="button-submit-gambit"
            >
              Submit
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
