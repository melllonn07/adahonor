import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <LoaderCircle size={60} className="animate-spin stroke-primary" />
    </div>
  );
}
