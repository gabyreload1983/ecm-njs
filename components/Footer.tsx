import Image from "next/image";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="" width={20} height={20} />
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
        </div>
        <span>
          {site.contadora} · {site.matricula}
        </span>
      </div>
    </footer>
  );
}
