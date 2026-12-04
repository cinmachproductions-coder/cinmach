import Image from "next/image";
import Link from "next/link";
import { cases } from "@/content/site";
import { Icon } from "./Icon";

/** Home work section: the lead case with imagery, the rest as buttons to their own pages. */
export function Showcase() {
  const [lead, ...rest] = cases;
  return (
    <div className="showcase">
      <Link className="ws ws-wide" href={`/work/${lead.slug}`} data-cursor="View">
        <div className="ws-meta rv">
          <span className="n">01</span>
          <div>
            <h3>{lead.name}</h3>
            <span className="cat">{lead.cat}</span>
          </div>
          <p>{lead.short}</p>
          <span className="link-arrow"><span className="u">View project</span><Icon name="ne" /></span>
        </div>
        <div className="ws-media">
          <span className="ws-img mask">
            <Image src={`/img/work/${lead.slug}-1.jpg`} alt={`${lead.name}: ${lead.short}`} fill sizes="(min-width:900px) 62vw, 100vw" />
          </span>
        </div>
      </Link>
      <div className="ws-more rv">
        <span className="eyebrow">More work</span>
        <div className="ws-more-links">
          {rest.map((c) => (
            <Link className="btn btn-secondary" href={`/work/${c.slug}`} key={c.slug}>
              {c.name} <Icon name="ne" />
            </Link>
          ))}
          <Link className="btn btn-primary" href="/work">View all work <Icon name="arrow" /></Link>
        </div>
      </div>
    </div>
  );
}
