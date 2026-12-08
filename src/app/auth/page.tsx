import { LoginForm } from "@/components/features/auth/LoginForm";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full h-full min-h-screen relative">
      <div className="absolute h-screen w-full -z-10">
        <Image
          src="/bg-bpsme2.png"
          alt="hero image"
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="p-2 w-full h-screen flex flex-col items-center justify-center gap-6">
        <Image
          src="/logo-adahonor2.png"
          alt="Logo ADA HONOR"
          width={80}
          height={80}
          priority
          className="drop-shadow-lg"
        />
        <h1 className="text-4xl text-center font-semibold text-white">
          ADA HONOR <br />
          <span className="text-xl font-normal">
            Asisten Digital Notifikasi Honor dan Perjadin
          </span>
        </h1>
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
