import Link from "next/link";
import { WhatsAppIcon } from "@/components/Icon";

export default function FloatingActions({ whatsapp, name }: { whatsapp: string; name: string }) {
  const number = whatsapp.replace(/[^\d]/g, "");
  const message = encodeURIComponent(`Hi ${name}, I'd like to discuss a project.`);

  return (
    <>
      {number ? (
        <a
          aria-label="Chat with us on WhatsApp"
          className="whatsapp-float"
          href={`https://wa.me/${number}?text=${message}`}
          rel="noreferrer"
          target="_blank"
        >
          <WhatsAppIcon />
        </a>
      ) : null}
      <Link className="quote-float" href="/contact">
        Get a quote
      </Link>
    </>
  );
}
