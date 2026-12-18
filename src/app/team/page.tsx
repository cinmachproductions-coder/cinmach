import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta, PageHead, SectionHead } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { claims, leadership, team, type Member } from "@/content/site";
import { og } from "@/lib/og";

const description = "Meet the people behind Cinmach Productions: strategists, directors, editors and designers.";

export const metadata: Metadata = {
  title: "Team",
  description,
  alternates: { canonical: "/team" },
  openGraph: og("Team", "/team", description),
};

function Photo({ m, sizes }: { m: Member; sizes: string }) {
  return (
    <div className="tm-photo">
      {m.photo ? (
        <Image src={m.photo} alt={m.name} fill sizes={sizes} />
      ) : (
        <span className="tm-empty" aria-hidden="true">
          <Icon name="camera" />
        </span>
      )}
    </div>
  );
}

export default function TeamPage() {
  // Hidden for now: set `claims.showTeam` to true in src/content/site.ts to bring the page back.
  if (!claims.showTeam) notFound();
  return (
    <div className="view">
      <PageHead
        eyebrow="Our team"
        title={<>The people behind the <em>frame</em>.</>}
        lead="Strategists, directors, editors and designers working as one crew, from the first brief to the final cut."
        crumbs={[{ label: "Team" }]}
      />

      <section className="section tight-top">
        <div className="wrap">
          <SectionHead eyebrow="Leadership" title="Heads of the company." />
          <div className="lead-grid">
            {leadership.map((m, i) => (
              <article className="tm tm-lead rv" key={i}>
                <Photo m={m} sizes="(min-width: 900px) 33vw, 100vw" />
                <div className="tm-body">
                  <span className="eyebrow muted">{m.role}</span>
                  <h3 className="h3">{m.name}</h3>
                  {m.bio && <p>{m.bio}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-alt">
        <div className="wrap">
          <SectionHead eyebrow="The crew" title="Creatives who make it happen." />
          <div className="team-grid">
            {team.map((m, i) => (
              <article className="tm rv" key={i}>
                <Photo m={m} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" />
                <div className="tm-body">
                  <h3 className="h4">{m.name}</h3>
                  <span className="tm-role">{m.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="join card feature rv">
            <div>
              <span className="eyebrow">Careers</span>
              <h2 className="d-sm">Want to join the crew?</h2>
              <p className="lead">We’re always looking for people who care about craft and results. Send us your portfolio.</p>
            </div>
            <Link className="btn btn-ink btn-xl magnetic" href="/contact">
              Get in touch <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <Cta alt />
    </div>
  );
}
