import Link from "next/link";
import { PilotForm } from "@/components/pilot-form";
import Image from "next/image";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { Shot, type ShotName } from "@/components/stage";
import bits from "@/lib/bits.json";

// Every page as the store film: one straight phone stays in the middle
// and every sentence runs through it. Motion is CSS only (app/film.css): on laptops the
// scenes open out of each other as you scroll; elsewhere they are full-colour sections.

/** The longest line decides how big the sentence can be (film.css) */
const longest = (...sides: string[][]) => Math.max(...sides.flat().map((line) => line.length));

/** One line of display type that slides up from behind its own edge */
function Lines({ text }: { text: string[] }) {
  // the space keeps two lines from reading as one word in the page's text
  return text.map((line, i) => (
    <Fragment key={line}>
      {i > 0 && " "}
      <span className="ln">
        <span>{line}</span>
      </span>
    </Fragment>
  ));
}

/** First view. The switch is two radio buttons, so it works before any script loads */
function Opening() {
  return (
    <section className="who" aria-label="FitLens AI: fitness, simplified">
      <fieldset className="who-switch">
        <legend className="sr-only">Who are you?</legend>
        <input type="radio" name="who" id="who-me" defaultChecked />
        <label htmlFor="who-me">For me</label>
        <input type="radio" name="who" id="who-pro" />
        <label htmlFor="who-pro">For trainers</label>
      </fieldset>

      <div className="who-side who-me">
        <h1 className="contents">
          <span className="who-kind">All-in-one fitness app</span>{" "}
          {/* the spaces keep the words apart for search engines */}
          <span className="who-l big"><Lines text={["Fitness,"]} /></span>{" "}
          <span className="who-r big"><Lines text={["simplified."]} /></span>
        </h1>
        <div className="who-phone">
          <Shot name="home-u" eager sizes="(min-width: 1000px) 440px, 76vw" />
        </div>
        <div className="who-foot">
          <p>Your meals, workouts, steps and sleep in one app, with AI to help you plan.</p>
          <a href="#get-app" className="pill">Get the app</a>
          <a href="#try" className="who-try">Try it without downloading</a>
        </div>
      </div>

      {/* the same phone in the same place: flipping the switch changes its screen */}
      <div className="who-side who-pro">
        <p className="who-l big"><Lines text={["You\u2019re the", "trainer."]} /></p>
        <p className="who-r big"><Lines text={["We are the", "clipboard."]} /></p>
        <div className="who-phone">
          <Shot name="t-dash-u" eager sizes="(min-width: 1000px) 440px, 76vw" />
        </div>
        <div className="who-foot">
          <p>See who needs you today, and what every client eats and lifts. Free for up to 5 clients.</p>
          <Link href="/for-trainers" className="pill">See it for trainers</Link>
          <a href="#try" className="who-try">Try it without downloading</a>
        </div>
        <div className="who-mail"><PilotForm small id="home-open-email" /></div>
      </div>
    </section>
  );
}

/** A small real piece of the app, and what it is in a few words: [picture, bold, rest] */
type Bit = [keyof typeof bits, string, string?];
export type Scene = { look: string; left: string[]; right: string[]; phone: ShotName; text: ReactNode; bits: Bit[]; link?: { href: string; text: string }; /** Not in the app yet: `left` says so, in orange */ soon?: boolean };

/**
 * The switch picks the story: "For me" is about using the app, "For trainers" about clients.
 * Both are on the page, each with its own number of scenes.
 */
export function CircleFilm({ me, pro }: { me: Scene[]; pro: Scene[] }) {
  return (
    <div className="film film-two" style={{ "--me": me.length, "--pro": pro.length } as CSSProperties}>
      <div className="film-stk">
        <Opening />
        <Scenes scenes={me} side="for-me" />
        <Scenes scenes={pro} side="for-pro" />
      </div>
    </div>
  );
}

export type Opening = {
  /** Background: on-paper, on-black, on-graphite, on-orange, on-green or on-night */
  look: string;
  /** The page's H1, split around the phone */
  left: string[];
  right: string[];
  phone: ShotName;
  /** One bold line under the heading: who the page is for */
  kind: string;
  lead: ReactNode;
  crumbs: { name: string; path: string }[];
};

/** An inner page: its heading split around one phone, then its scenes in the same place. `get` holds the store buttons */
export function PageFilm({ open, get, scenes = [], mail }: { open: Opening; get: ReactNode; scenes?: Scene[]; /** Id of the trainer email form in this first view */ mail?: string }) {
  const { look, left, right, phone, kind, lead, crumbs } = open;
  const size = { "--len": longest(left, right), "--rows": Math.max(left.length, right.length), "--right": right.length, "--left": left.length };
  const first = (
    <section className={`who one ${look}`} style={size as CSSProperties}>
      <div className="who-side">
        <nav aria-label="Breadcrumb" className="who-crumbs">
          {crumbs.map((c, i) =>
            i < crumbs.length - 1 ? (
              <Fragment key={c.path}>
                <Link href={c.path}>{c.name}</Link> <span aria-hidden>/</span>{" "}
              </Fragment>
            ) : (
              <span key={c.path} aria-current="page">{c.name}</span>
            ),
          )}
        </nav>
        <h1 className="contents">
          <span className="who-l big"><Lines text={left} /></span>{" "}
          <span className="who-r big"><Lines text={right} /></span>
        </h1>
        <div className="who-phone">
          <Shot name={phone} eager sizes="(min-width: 1000px) 440px, 76vw" />
        </div>
        <div className="who-foot">
          <p className="who-kind">{kind}</p>
          <p>{lead}</p>
          {get}
        </div>
        {mail && <div className="who-mail"><PilotForm small agentTool id={mail} /></div>}
      </div>
    </section>
  );
  if (!scenes.length) return first;
  return (
    <div className="film" style={{ "--n": scenes.length } as CSSProperties}>
      <div className="film-stk">
        {first}
        <Scenes scenes={scenes} />
      </div>
    </div>
  );
}

function Scenes({ scenes, side = "" }: { scenes: Scene[]; side?: string }) {
  return scenes.map(({ look, left, right, phone, text, bits: pieces, link, soon }, i) => (
    <section key={phone} className={`scene ${look} ${side} ${soon ? "soon" : ""}`} style={{ "--i": i, "--len": longest(left, right) } as CSSProperties}>
      <h2 className="contents">
        <span className="scene-l big"><Lines text={left} /></span>{" "}
        <span className="scene-r big"><Lines text={right} /></span>
      </h2>
      <div className="scene-phone">
        <Shot name={phone} sizes="(min-width: 1000px) 400px, 70vw" />
      </div>
      <div className="scene-text">
        <p>{text}</p>
        {link && <Link href={link.href}>{link.text}</Link>}
      </div>
      {pieces.length > 0 && <ul className="bits">
        {pieces.map(([name, bold, rest]) => (
          <li key={name} style={{ "--r": bits[name][0] / bits[name][1] } as CSSProperties}>
            {/* the words next to it say what it shows */}
            <Image src={`/screens/bits/${name}.webp`} alt="" width={bits[name][0]} height={bits[name][1]} sizes="(min-width: 1000px) 24vw, 76vw" />
            <p><b>{bold}</b> {rest}</p>
          </li>
        ))}
      </ul>}
    </section>
  ));
}

/** The last picture: the same split sentence on the brand orange */
export function Finale({ children }: { children: ReactNode }) {
  return (
    <section id="get-app" className="scene last on-orange">
      <h2 className="contents">
        <span className="scene-l big"><Lines text={["Day 1", "starts"]} /></span>{" "}
        <span className="scene-r big"><Lines text={["today."]} /></span>
      </h2>
      <div className="scene-phone">
        <Shot name="plan-day-u" sizes="(min-width: 1000px) 400px, 70vw" />
      </div>
      <div className="scene-text">{children}</div>
    </section>
  );
}
