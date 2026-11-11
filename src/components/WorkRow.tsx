import Link from "next/link";
import type { CaseStudy } from "@/content/site";
import { Icon } from "./Icon";

export function WorkRow({ c, i }: { c: CaseStudy; i: number }) {
  return (
    <Link className="wl rv" href={`/work/${c.slug}`} data-cursor="View" data-filter={c.filter}>
      <span className="n">{String(i + 1).padStart(2, "0")}</span>
      <h3>{c.name}</h3>
      <div className="info">
        <span className="cat">{c.cat}</span>
        <p>{c.short}</p>
        <div className="chips">
          {c.services.map((s) => (
            <span className="badge" key={s}>{s}</span>
          ))}
        </div>
      </div>
      <span className="go" aria-hidden="true">
        <Icon name="arrow" />
      </span>
    </Link>
  );
}
