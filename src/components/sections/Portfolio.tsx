import type { ReactNode } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MockFrame } from "@/components/mockups/ConceptSite";
import { conceptIds, conceptImages, type PortfolioConceptId } from "@/components/mockups/concepts";
import { PortfolioClient } from "./PortfolioClient";

/** Server-rendered thumbnail (browser frame + phone) so the heavy mock markup is not hydrated as client code. */
function Thumb({ id, alt }: { id: PortfolioConceptId; alt: string }) {
  const img = conceptImages[id];
  if (img)
    return (
      <div className="p-3 pb-0">
        <div className="relative aspect-[16/11] overflow-hidden rounded-t-2xl border border-b-0 border-white/10" style={{ background: img.bg }}>
          <Image src={img.src} alt={alt} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw" className={img.mobile ? "object-cover object-left-top" : "object-cover object-center"} />
          {img.mobile && (
            <div aria-hidden="true" className="absolute bottom-[-18%] end-[4%] w-[24%] rounded-[0.9rem] border border-white/20 bg-[#0b0e17] p-[3px] shadow-2xl">
              <div className="relative aspect-[460/996] overflow-hidden rounded-[0.7rem]">
                <Image src={img.mobile} alt="" fill sizes="120px" className="object-cover object-top" />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  return (
    <div className="relative p-3 pb-0">
      <div className="overflow-hidden rounded-t-2xl border border-b-0 border-white/10">
        <div className="flex items-center gap-1.5 bg-[#151b2b] px-3 py-2" aria-hidden="true">
          <i className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <i className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <i className="h-2 w-2 rounded-full bg-[#28c840]" />
          <span className="ms-3 h-3 flex-1 rounded-full bg-white/[0.06]" />
        </div>
        <div role="img" aria-label={alt}>
          <MockFrame compact id={id} uid={`card-${id}`} className="mock-scroll" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute bottom-2 end-6 w-[20%] rounded-[0.9rem] border-[3px] border-[#0b0e17] bg-[#0b0e17] shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
        <div className="overflow-hidden rounded-[0.65rem]">
          <MockFrame compact id={id} device="mobile" uid={`card-m-${id}`} />
        </div>
      </div>
    </div>
  );
}

export async function Portfolio() {
  const t = await getTranslations("portfolio");
  const thumbs = Object.fromEntries(conceptIds.map((id) => [id, <Thumb key={id} id={id} alt={t(`items.${id}.alt`)} />])) as Record<PortfolioConceptId, ReactNode>;
  return <PortfolioClient thumbs={thumbs} />;
}
