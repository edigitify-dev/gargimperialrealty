import "./brand.css";
import Image from "next/image";

export default function Brand() {
  return (
    <a href="/" className="brand" aria-label="Garg Imperial Realty home">
      <Image className="brand-logo brand-logo-dark" src="/logo/garg-imperial-logo-dark.png" alt="" width={1800} height={330} priority />
      <Image className="brand-logo brand-logo-gold" src="/logo/garg-imperial-logo-gold.png" alt="" width={1800} height={330} priority />
    </a>
  );
}
