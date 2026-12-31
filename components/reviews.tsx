"use client";

import { useEffect, useState } from "react";
import { APP_STORE_URL, playReviewsUrl } from "@/lib/site";
import { shorten, type Comment, type Rating, type Reviews as Answer, type Store } from "@/lib/stores";

// Our score and three comments from the two stores, read live by app/api/reviews. It arrives after the page,
// so it costs the first view nothing. No answer, no section: there is never a made-up number.

const STORE: Record<Store, string> = { google: "Google Play", apple: "the App Store" };
// The App Store has no page for a single comment
const linkTo = (store: Store, country?: string, id?: string) =>
  store === "google" ? playReviewsUrl(country, id) : `${APP_STORE_URL}?see-all=reviews`;

const countryName = (code: string) => {
  const name = new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  return /^(United|Netherlands|Philippines|Czech|Bahamas|Maldives)/.test(name) ? `the ${name}` : name;
};
const day = (at: string) => new Date(at).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

function Stars({ value, className = "" }: { value: number; className?: string }) {
  return (
    <span role="img" aria-label={`${value} out of 5 stars`} className={`stars ${className}`} style={{ "--full": `${value * 20}%` } as React.CSSProperties}>
      <span aria-hidden>{"\u2605\u2605\u2605\u2605\u2605"}</span>
    </span>
  );
}

/** `link`: only when there are no comments, or it would say the same twice */
function Score({ rating, link }: { rating: Rating; link: boolean }) {
  const name = STORE[rating.store];
  return (
    <div className="score">
      <p className="score-n">{rating.value.toFixed(1)}</p>
      <Stars value={rating.value} />
      <p className="score-from">
        <b>On {name} in {countryName(rating.country)}</b>
        <span>{rating.count.toLocaleString("en-US")} {rating.count === 1 ? "rating" : "ratings"}</span>
      </p>
      {link && <a href={linkTo(rating.store, rating.country)} target="_blank" rel="noopener noreferrer">See it on {name}</a>}
    </div>
  );
}

function Said({ comment, country }: { comment: Comment; country?: string }) {
  const [open, setOpen] = useState(false);
  const { stars, text, name, at, store, id } = comment;
  const long = shorten(text);
  return (
    <li>
      <blockquote className={long ? "" : "short"}>
        {long && !open ? long : text}
        {long && <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Show less" : "Read more"}</button>}
      </blockquote>
      <p>
        <Stars value={stars} /> <b>{name}</b>{" "}
        <a href={linkTo(store, country, id)} target="_blank" rel="noopener noreferrer" aria-label={`${name}\u2019s review on ${STORE[store]}, ${day(at)}`}>
          {day(at)}, {STORE[store].replace("the ", "")}
        </a>
      </p>
    </li>
  );
}

export function Reviews() {
  const [answer, setAnswer] = useState<Answer>();

  useEffect(() => {
    let gone = false;
    // In development ?country=IN shows what a visitor from there gets
    const ask = () => fetch(`/api/reviews${process.env.NODE_ENV === "development" ? location.search : ""}`)
      .then((r) => (r.ok ? r.json() : undefined))
      .then((a?: Answer) => { if (!gone && a && (a.ratings.length || a.comments.length)) setAnswer(a); })
      .catch(() => {});
    if (document.readyState === "complete") ask();
    else window.addEventListener("load", ask, { once: true });
    return () => { gone = true; window.removeEventListener("load", ask); };
  }, []);

  // The section arrives after the page: a link to it goes there now, and somebody sent to the
  // store buttons below it stays with them
  useEffect(() => {
    if (!answer) return;
    if (location.hash === "#reviews") return document.getElementById("reviews")?.scrollIntoView({ behavior: "instant" });
    if (location.hash !== "#get-app") return;
    const goal = document.getElementById("get-app");
    if (goal && Math.abs(goal.getBoundingClientRect().top) < innerHeight * 2) goal.scrollIntoView({ behavior: "instant" });
  }, [answer]);

  if (!answer) return null;
  const { ratings, comments } = answer;
  const stores = [...new Set(comments.map((c) => c.store))];
  const from = (store: Store) => ratings.find((r) => r.store === store)?.country;

  return (
    <section id="reviews" className="on-light reviews">
      <h2 className="big">In their words.</h2>
      <div className="reviews-in">
        <div className="scores">{ratings.map((r) => <Score key={r.store} rating={r} link={!stores.includes(r.store)} />)}</div>
        {comments.length > 0 && (
          <div>
            <ul>{comments.map((c) => <Said key={c.store + c.id} comment={c} country={from(c.store)} />)}</ul>
            {stores.map((store) => (
              <a key={store} href={linkTo(store, from(store))} target="_blank" rel="noopener noreferrer" className="reviews-more">View more reviews on {STORE[store]}</a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
