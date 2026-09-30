"use client";

import { useRouter } from "next/navigation";
import { LoaderCircle, LogOutIcon } from "lucide-react";
import { useTransition } from "react";
import { queryClient } from "@/lib/query-client";
import { logout } from "@/services/apiAuth";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function LogoutButton() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLogout = async () => {
    startTransition(async () => {
      const res = await logout();
      if (res?.error) {
        toast.error("Opps terjadi kesalahan, coba lagi nanti");
        return;
      }
      queryClient.removeQueries();
      router.push("/auth");
    });
  };

  return (
    <Button
      className="w-full"
      variant="destructive"
      onClick={handleLogout}
      disabled={isPending}
    >
      {isPending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <>
          <LogOutIcon />
          Logout
        </>
      )}
    </Button>
  );
}
