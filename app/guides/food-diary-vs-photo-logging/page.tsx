import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/cards";
import Link from "next/link";
import { GuideLayout } from "@/components/guide-layout";
import { getGuide } from "@/lib/guides";

const guide = getGuide("food-diary-vs-photo-logging");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: `/guides/${guide.slug}` },
  openGraph: pageOpenGraph({
    type: "article",
    url: `/guides/${guide.slug}`,
    title: `${guide.title} | FitLens AI`,
    description: guide.description,
  }),
};

export default function Page() {
  return (
    <GuideLayout
      guide={guide}
      cta={{
        lines: ["One photo.", "No diary."],
        body: "Let one client log with photos for a week and compare it with the old way.",
        placement: "diary-guide",
      }}
    >
      <p>
        Every coach eventually has to decide how clients will record what they
        eat. The three most common options are a written food diary, a
        calorie-counting app, and photo logging. Each one trades client effort
        against detail and against how much work it creates for you. Here is how
        they compare.
      </p>

      <h2>What is a photo food diary?</h2>
      <p>
        A photo food diary is a food log made of pictures instead of written
        entries: the client takes a photo of each meal or snack before eating,
        often with a short note about anything the camera cannot show, such as
        oil, sauce or a second helping. The photos are time-stamped, so the
        diary also shows when and how often the client eats. Some photo food
        diary apps only store the pictures; newer ones also estimate calories
        and macros from each photo.
      </p>

      <h2>The short version</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Written food diary</th>
            <th>Calorie-counting app</th>
            <th>Photo logging</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <strong>Client effort per meal</strong>
            </td>
            <td>Low</td>
            <td>High: search, weigh, scan</td>
            <td>Lowest: one photo</td>
          </tr>
          <tr>
            <td>
              <strong>Numbers (calories, macros)</strong>
            </td>
            <td>No</td>
            <td>Yes, detailed</td>
            <td>Yes, if the app estimates them</td>
          </tr>
          <tr>
            <td>
              <strong>Accuracy</strong>
            </td>
            <td>Low: written from memory, portions guessed</td>
            <td>High, if food is weighed and entered carefully</td>
            <td>Good for portions; misses hidden oils and sauces</td>
          </tr>
          <tr>
            <td>
              <strong>Shows portions and context</strong>
            </td>
            <td>Rarely</td>
            <td>Only as entered</td>
            <td>Yes, you see the actual plate</td>
          </tr>
          <tr>
            <td>
              <strong>Coach visibility</strong>
            </td>
            <td>Whatever the client shares</td>
            <td>Usually screenshots</td>
            <td>Direct, if the app connects to the coach</td>
          </tr>
          <tr>
            <td>
              <strong>Typical drop-off</strong>
            </td>
            <td>Entries get vaguer over time</td>
            <td>Tedium after the first weeks</td>
            <td>Forgetting to take the photo</td>
          </tr>
        </tbody>
      </table>

      <h2>Written food diaries</h2>
      <p>
        A notebook, a notes app or a chat thread with the coach. The barrier to
        start is almost zero, which is why many coaches begin here.
      </p>
      <ul>
        <li>
          <strong>Good for:</strong> building awareness, spotting habits such as
          late-night snacking, and clients who dislike apps.
        </li>
        <li>
          <strong>Watch out for:</strong> vague entries (&ldquo;chicken and
          rice&rdquo;), no portion sizes, and no numbers to compare against
          targets. Entries also tend to arrive in batches, written from memory.
        </li>
      </ul>

      <h2>Calorie-counting apps</h2>
      <p>
        Database apps where the client searches each food, enters an amount and
        sometimes scans barcodes. They give the most detailed numbers, when they
        are used carefully.
      </p>
      <ul>
        <li>
          <strong>Good for:</strong> detail-oriented clients, specific goals
          such as contest prep, and packaged food with barcodes.
        </li>
        <li>
          <strong>Watch out for:</strong> the effort. Many clients start strong,
          then stop logging the meals that matter most: restaurants, busy days,
          the weekend. Database entries also vary in quality, and you usually
          only see what the client chooses to screenshot.
        </li>
      </ul>

      <h2>Photo logging</h2>
      <p>
        The client photographs each meal. Simple photo diaries only show you the
        picture; newer tools also estimate the calories and macros from it.
      </p>
      <ul>
        <li>
          <strong>Good for:</strong> busy clients, building a consistent habit,
          and coaches who want to see what was actually on the plate, not a
          description of it.
        </li>
        <li>
          <strong>Watch out for:</strong> hidden ingredients such as oils and
          sauces, and forgotten photos. A short text note alongside the photo
          fixes most accuracy issues. There is more on this in{" "}
          <Link href="/guides/ai-calorie-counter-accuracy">
            how accurate AI calorie counters are
          </Link>
          .
        </li>
      </ul>

      <h2>What the research says</h2>
      <p>
        Studies comparing photo food records with written diaries are small,
        but they point the same way:
      </p>
      <ul>
        <li>
          <strong>Photos are more consistent.</strong> In a study where 30
          adults ate the same meal on three different days, photographic food
          records gave more repeatable energy estimates than written diet
          diaries, and the authors concluded that photo records &ldquo;offer
          superior precision to the diet diary&rdquo; (
          <a
            href="https://doi.org/10.3389/fnut.2020.00099"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fontana et al., Frontiers in Nutrition, 2020
          </a>
          ).
        </li>
        <li>
          <strong>Photos plus a short note match a written diary, with less
          effort.</strong> In 16 children aged 9 to 12, a diary of photos with
          short written descriptions gave similar results to a paper diary for
          all macronutrients, reduced the work for participants and
          researchers, and the children preferred it (
          <a
            href="https://doi.org/10.3390/nu10020240"
            target="_blank"
            rel="noopener noreferrer"
          >
            Davison et al., Nutrients, 2018
          </a>
          ).
        </li>
        <li>
          <strong>Taking the photo changes the choice.</strong> In a pilot
          with 43 participants, photo food diaries were more likely than
          written ones to change food choices, because the photo is taken at
          the moment of deciding what to eat, not written up afterwards (
          <a
            href="https://doi.org/10.1111/j.1470-6431.2008.00725.x"
            target="_blank"
            rel="noopener noreferrer"
          >
            Zepeda and Deal, International Journal of Consumer Studies, 2008
          </a>
          ).
        </li>
      </ul>
      <p>
        None of this makes photo logging perfect. Photos still miss what the
        camera cannot see, and a client who forgets to take the photo leaves a
        gap just like a skipped diary entry. For coaching, though, a consistent
        record you can actually see beats a precise one the client stops
        keeping.
      </p>

      <h2>Which should you use?</h2>
      <p>
        Match the method to the client and the goal, not the other way round:
      </p>
      <ul>
        <li>
          <strong>New to tracking, or easily overwhelmed:</strong> photo
          logging, focusing on consistency first.
        </li>
        <li>
          <strong>Needs precise numbers for a short phase:</strong> a
          weighing-and-searching app, for a set period.
        </li>
        <li>
          <strong>Mainly working on habits and awareness:</strong> a food diary
          or photo log is enough.
        </li>
        <li>
          <strong>You coach many clients:</strong> choose a method where the
          results come to you automatically, so you are not chasing screenshots.
        </li>
      </ul>
      <p>
        Many coaches end up with a hybrid: photos for everyday meals, labels for
        packaged food, and a short note whenever something is not visible.
        Whatever you choose, the tracking only pays off if you review it and
        respond. See{" "}
        <Link href="/guides/track-client-nutrition">
          how to track your clients&apos; nutrition
        </Link>{" "}
        for a simple weekly routine.
      </p>

      <h2>Common questions</h2>
      <h3>Is a photo food diary accurate?</h3>
      <p>
        Accurate enough for coaching. Photos record portions and what was
        actually on the plate better than memory does, and research found
        photo records more consistent than written diaries. Their blind spot is
        hidden ingredients, so ask clients to add a few words for oils, sauces
        and drinks.
      </p>
      <h3>Will clients stick with photo logging?</h3>
      <p>
        It takes seconds per meal, which helps, but the common failure is
        forgetting the photo. Meal-time reminders and a coach who visibly
        responds to the photos keep the habit going far better than the method
        itself.
      </p>
      <h3>Can I combine a food diary with photos?</h3>
      <p>
        Yes, and it is often the best option: a photo of each meal plus a
        one-line note. You get the plate and the context, without asking the
        client to weigh or search for every food.
      </p>
      <h3>How often should I review a client&apos;s food log?</h3>
      <p>
        A quick daily glance to catch missed days and a proper weekly review
        against their targets works for most clients. Reviewing everything
        every day does not scale once you coach more than a handful of
        people.
      </p>

      <h2>Where FitLens AI fits</h2>
      <p>
        FitLens AI combines the low effort of photo logging with numbers you can
        coach from. Clients log with a photo or a one-line description, FitLens AI
        estimates calories, protein, carbs and fat, and every meal lands on your{" "}
        <Link href="/for-trainers">trainer dashboard</Link>, along with a daily list of clients who need
        attention.
      </p>
    </GuideLayout>
  );
}
