import type { CSSProperties } from "react";
import { ClipVideo } from "@/components/clip-video";

// The home page's videos. Motion is CSS only (film.css); without it they read as a normal section.

const CLIPS = [
  { key: "gym", title: "At the gym.", body: "Your plan, one set at a time, with your weights and a rest timer." },
  { key: "stretch", title: "At home.", body: "No equipment? Pick an at-home plan and follow it day by day." },
  { key: "run", title: "Out and about.", body: "Steps come in from Apple Health or Health Connect, with nothing to type." },
  { key: "coach", title: "With your trainer.", body: "Got one? They see your meals and workouts, and leave notes that help." },
];

/**
 * Words on the left, one video on the right. On laptops the section pins and the videos
 * sit on a big wheel that turns anticlockwise as you scroll; elsewhere they are a plain list
 */
export function VideoScene() {
  return (
    <section className="places" aria-labelledby="places-title">
      <h2 id="places-title" className="sr-only">Fits your real day</h2>
      <div className="places-stk">
        {CLIPS.map((c, i) => (
          <div key={c.key} className={`place p${i + 1}`} style={{ "--a": `${i * 60}deg` } as CSSProperties}>
            <div className="place-text">
              <h3 className="big">{c.title}</h3>
              <p>{c.body}</p>
            </div>
            <div className="place-arm">
              <div className="place-video">
                <ClipVideo src={`/video/clips/${c.key}-4x5.mp4`} poster={`/video/clips/${c.key}-4x5-poster.webp`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
