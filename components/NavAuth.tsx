"use client";

import { AuthLangToggle } from "@/components/AuthLangToggle";
import { PROFILE_LINKS } from "@/lib/portfolio-products";
import { useSiteLang } from "@/lib/use-site-lang";

export function NavAuth() {
  const lang = useSiteLang();

  return (
    <div className="nav-auth-wrap">
      <a
        className="nav-auth"
        href={PROFILE_LINKS.linkedin}
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn ↗
      </a>
      <AuthLangToggle lang={lang} onChange={() => {}} />
    </div>
  );
}
