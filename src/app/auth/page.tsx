import { LoginForm } from "@/components/features/auth/LoginForm";
import Image from "next/image";

export default function Page() {
  return (
    <div className="w-full h-full min-h-screen relative">
      <div className="absolute h-screen w-full -z-10">
        <Image
          src="/bg-scenery.webp"
          alt="hero image"
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="p-2 w-full h-screen flex flex-col items-center justify-center gap-8">
        <h1 className="text-4xl text-center font-semibold text-white">
          Selamat Datang di <br /> Aplikasi Notifikasi Gaji Pegawai BPS
          Kabupaten Muara Enim
        </h1>
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
