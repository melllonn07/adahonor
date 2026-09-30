import { MoveLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-white w-full h-screen relative">
      <div className="z-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <p className="text-[clamp(3rem,32vw,32rem)] text-gray-100 font-black">
          404
        </p>
      </div>

      <div className="absolute z-20 w-full max-w-md top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex flex-col gap-2 items-center justify-center">
          <p className="text-5xl text-center">🕵🏼</p>
          <p className="text-2xl text-center font-semibold">
            Oppss... Sepertinya anda tersesat!!!
          </p>
          <p className="text-center italic">
            Halaman yang anda cari tidak ditemukan atau halaman sudah dihapus.
          </p>
          <Link
            href="/"
            className="bg-gray-950 text-gray-50 px-3 py-2 text-sm font-semibold rounded-md flex items-center gap-2"
          >
            <MoveLeft /> Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}
