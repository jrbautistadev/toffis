import Image from "next/image";
import { business } from "@/config/business";

export default function Wordmark() {
  return (
    <a href="#home" className="wordmark">
      <Image src={business.logo} alt={business.name} width={2092} height={674} unoptimized />
    </a>
  );
}
