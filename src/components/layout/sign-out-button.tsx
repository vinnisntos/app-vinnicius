import { LogOut } from "lucide-react";
import { signOut } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  return (
    <form action={signOut}>
      <Button
        type="submit"
        variant="ghost"
        className="h-11 w-full justify-start gap-3 px-3 text-text-secondary hover:text-foreground"
      >
        <LogOut className="size-4" aria-hidden />
        Sair
      </Button>
    </form>
  );
}
