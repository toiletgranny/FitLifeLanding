import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle, Loader2 } from "lucide-react";

interface WaitlistFormProps {
  variant?: "hero" | "inline";
}

export function WaitlistForm({ variant = "inline" }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest("POST", "/api/waitlist", { email });
    },
    onSuccess: () => {
      setSuccess(true);
      setEmail("");
      toast({
        title: "You're on the list!",
        description: "We'll notify you when FitLovers launches.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Something went wrong",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      mutation.mutate(email);
    }
  };

  if (success) {
    return (
      <div 
        className={`flex items-center gap-3 ${
          variant === "hero" 
            ? "justify-center text-chart-2 text-lg" 
            : "text-chart-2"
        }`}
        data-testid="waitlist-success"
      >
        <CheckCircle className="w-6 h-6" />
        <span className="font-semibold">You're on the waitlist!</span>
      </div>
    );
  }

  return (
    <form 
      onSubmit={handleSubmit}
      className={`flex ${
        variant === "hero" 
          ? "flex-col sm:flex-row gap-3 w-full max-w-md mx-auto" 
          : "flex-col sm:flex-row gap-3"
      }`}
      data-testid="form-waitlist"
    >
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        disabled={mutation.isPending}
        className={`${
          variant === "hero" 
            ? "h-14 text-base" 
            : "h-12"
        } flex-1`}
        data-testid="input-waitlist-email"
      />
      <Button
        type="submit"
        disabled={mutation.isPending}
        size={variant === "hero" ? "lg" : "default"}
        className={variant === "hero" ? "h-14 px-8" : ""}
        data-testid="button-waitlist-submit"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Joining...
          </>
        ) : (
          "Join Waitlist"
        )}
      </Button>
    </form>
  );
}
