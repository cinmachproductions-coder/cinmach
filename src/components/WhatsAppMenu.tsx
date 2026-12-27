import { site, type IconName } from "@/content/site";
import { Icon } from "./Icon";
import "./whatsapp.css";

const topics: [string, IconName][] = [
  ["Photography", "camera"],
  ["Video production", "spark"],
  ["Events & activations", "calendar"],
  ["Digital marketing", "chart"],
  ["Websites & apps", "code"],
  ["Brand strategy", "target"],
  ["3D product visuals", "cube"],
];

function WhatsAppMark() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="2.3" d="M4 28l1.8-6.3a12.2 12.2 0 1 1 4.6 4.6Z" />
      <path fill="currentColor" d="M10.4 9.5c.5-.5 1.1-.6 1.8-.5.4 0 .7.2.9.7l1.2 2.9c.2.5.1.8-.2 1.2l-1 1.2c-.2.3-.1.6.1.9a10.5 10.5 0 0 0 4.6 4c.4.2.7.1.9-.2l1.4-1.7c.3-.3.6-.4 1-.2l3 1.4c.4.2.5.4.4.9-.1 1.9-1.9 3.2-3.8 3.2-4.4-.2-11.6-6.1-11.6-10.7 0-1.3.5-2.3 1.3-3.1Z" transform="translate(-.7 -.4)" />
    </svg>
  );
}

export function WhatsAppMenu() {
  return (
    <div className="wa">
      <button type="button" className="wa-launch" popoverTarget="wa-panel" aria-label="Open WhatsApp options">
        <WhatsAppMark />
      </button>
      <a className="wa-fallback" href={site.whatsapp} aria-label="Chat on WhatsApp"><WhatsAppMark /></a>
      <section id="wa-panel" popover="auto" aria-label="WhatsApp options">
        <div className="wa-head">
          <WhatsAppMark />
          <div><strong>Cinmach Productions</strong><small>WhatsApp</small></div>
          <button type="button" popoverTarget="wa-panel" popoverTargetAction="hide" aria-label="Close WhatsApp options">
            <Icon name="plus" />
          </button>
        </div>
        <div className="wa-body">
          <p>Hi, how can we help? <span>Choose a service or message us directly.</span></p>
          <a className="wa-team" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            <Icon name="people" /> Talk to our team <Icon name="ne" />
          </a>
          <ul>
            {topics.map(([topic, icon]) => (
              <li key={topic}>
                <a href={site.whatsapp + "?text=" + encodeURIComponent("Hi Cinmach, I’d like to discuss " + topic.toLowerCase() + ".")} target="_blank" rel="noopener noreferrer">
                  <Icon name={icon} /> {topic} <Icon name="ne" />
                </a>
              </li>
            ))}
          </ul>
          <small>Opens WhatsApp. You choose when to send.</small>
        </div>
      </section>
    </div>
  );
}
