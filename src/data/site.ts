import curatedRaw from "./curated-videos.json";

export interface VideoScoreComponents {
  views_log_norm: number;
  likes_log_norm?: number | null;
  like_to_view_norm?: number | null;
  blended_score: number;
}

export interface CuratedVideo {
  rank: number;
  video_id: string;
  title: string;
  url: string;
  channel: string;
  view_count: number;
  like_count: number | null;
  comment_count: number | null;
  like_to_view_pct: number | null;
  upload_date: string;
  duration_seconds: number;
  duration: string;
  summary: string;
  ranking_rationale: string;
  views_rank: number;
  score_basis: string;
  score_components: VideoScoreComponents;
  blended_score: number;
  training_aids_featured?: string;
}

export interface RawCategory {
  name: string;
  count: number;
  videos: CuratedVideo[];
}

export interface CuratedDataset {
  generated_at: string;
  ranking_updated_at: string;
  source: string;
  ranking_method: string;
  blended_score_formula: {
    weights: { views: number; likes: number; ratio: number };
    normalization: string;
    missing_likes_rule: string;
  };
  caveats: string[];
  categories: {
    driver: RawCategory;
    irons: RawCategory;
    wedges: RawCategory;
    putting: RawCategory;
    aids: RawCategory;
  };
}

export const dataset = curatedRaw as CuratedDataset;

export type CategorySlug = "driver" | "irons" | "wedges" | "putting" | "training-aids";
export type RawCategoryKey = keyof CuratedDataset["categories"];

export interface CategoryFAQ {
  q: string;
  a: string;
}

export interface CategoryMeta {
  slug: CategorySlug;
  rawKey: RawCategoryKey;
  name: string;
  shortName: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  keyFocus: string[];
  faqs: CategoryFAQ[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "driver",
    rawKey: "driver",
    name: "Driver",
    shortName: "Driver",
    tagline: "Eliminate the slice, optimize launch, and find more fairways off the tee.",
    seoTitle: "Top 25 Best Driver Golf Instruction Videos on YouTube | Strike School Golf",
    seoDescription:
      "The top 25 YouTube driver golf lessons ranked by Blended Score (verified views, likes, and engagement). Fix your slice, gain distance, and build a repeatable tee shot.",
    intro:
      "Driving is the most searched topic in golf instruction—and for good reason. The highest-rated YouTube driver lessons converge on a few core fundamentals: playing the ball forward near the lead heel, sweeping slightly upward through impact, squaring the clubface relative to the swing path to cure a slice, and keeping a calm, repeatable pre-shot routine.",
    keyFocus: [
      "Square the clubface to eliminate the slice",
      "Ball forward & slight spine tilt for an upward strike",
      "Repeatable tempo and inside approach path",
    ],
    faqs: [
      {
        q: "How do I stop slicing my driver?",
        a: "Start with the clubface: a slice happens when the face is open relative to the club's swing path, often from an over-the-top outside-in move. Learn to return the face square, let the club approach from the inside, and rely on a short pre-shot routine so the fix repeats on the course.",
      },
      {
        q: "What is the main difference between a driver swing and an iron swing?",
        a: "With irons you strike down on the ball and take turf after impact; with a driver off a tee you want a sweeping, slightly upward strike. Play the ball forward near your lead heel and feel a subtle spine tilt away from the target.",
      },
      {
        q: "How are the Top 25 Driver videos ranked?",
        a: "Each video is ranked by our Blended Score (0–100): 50% log-normalized views, 25% log-normalized likes, and 25% like-to-view engagement ratio, normalized across the 25 verified videos in the Driver category.",
      },
    ],
  },
  {
    slug: "irons",
    rawKey: "irons",
    name: "Irons",
    shortName: "Irons",
    tagline: "Compress the golf ball with crisp ball-first, turf-second iron contact.",
    seoTitle: "Top 25 Best Iron Golf Instruction Videos on YouTube | Strike School Golf",
    seoDescription:
      "The top 25 YouTube iron golf lessons ranked by Blended Score. Stop hitting behind the ball, compress your irons, and control low point for consistent approach shots.",
    intro:
      "Great iron play comes down to low-point control: striking the golf ball first and brushing the turf on the target side afterward. Across the 25 top-performing iron lessons on YouTube, coaches consistently emphasize setup checks—ball position, balanced weight, and posture—before making major swing overhauls.",
    keyFocus: [
      "Ball-first, turf-second impact compression",
      "Low-point control and forward shaft lean",
      "Checking ball position, weight, and posture to cure fat shots",
    ],
    faqs: [
      {
        q: "How do I stop hitting behind the ball with my irons?",
        a: "Check your setup before overhauling your swing: verify ball position, make sure weight isn't hanging on your trail foot, and maintain posture through impact. Practice brushing the turf on the target side of a line or tee placed just ahead of the ball.",
      },
      {
        q: "How do I compress my irons like a better player?",
        a: "Shift pressure onto your lead side early in the downswing so the bottom of your swing arc occurs just past the ball, letting the iron loft do the work rather than scooping at impact.",
      },
      {
        q: "Should I practice full swings right away when fixing iron contact?",
        a: "Top coaches recommend starting with half-speed, waist-high swings to groove ball-first contact, then gradually building back to full swing speed once solid strikes become automatic.",
      },
    ],
  },
  {
    slug: "wedges",
    rawKey: "wedges",
    name: "Wedges",
    shortName: "Wedges",
    tagline: "Master chipping, pitching, distance wedges, and greenside bunker escapes.",
    seoTitle: "Top 25 Best Wedge & Short Game Golf Videos on YouTube | Strike School Golf",
    seoDescription:
      "The top 25 YouTube wedge, chipping, pitching, and bunker lessons ranked by Blended Score. Save strokes around the green with proven short-game fundamentals.",
    intro:
      "More strokes are saved within 100 yards of the green than anywhere else on the scorecard. The highest-ranked wedge lessons teach shot selection first—choosing a high-percentage chip-and-run when green is available, pitching when you need carry and stop, and controlling 30–100 yard wedge distances with swing length instead of swing effort.",
    keyFocus: [
      "Shot selection first: chip-and-run vs. pitch vs. flop",
      "Lead-side weight and chest rotation on chips",
      "Distance control via clock-system swing length",
    ],
    faqs: [
      {
        q: "What is the easiest chipping technique for most golfers?",
        a: "Use a chip-and-run whenever you have green to work with: set your weight slightly toward your lead foot, keep your hands quiet, and let your chest rotate the club through so the ball lands early and rolls out predictably.",
      },
      {
        q: "When should I chip versus pitch around the green?",
        a: "Chip when there is clear green between you and the hole and the ball can roll out; pitch when you need to carry rough, a bunker, or a slope and stop the ball sooner. Save the flop shot for tight pins with a good lie.",
      },
      {
        q: "How do I control distance on 30-to-100-yard wedge shots?",
        a: "Keep your tempo smooth and vary the length of your backswing (often taught as a clock system—e.g., 8 o'clock, 9 o'clock, 10 o'clock) across your wedges rather than swinging harder or decelerating.",
      },
    ],
  },
  {
    slug: "putting",
    rawKey: "putting",
    name: "Putting",
    shortName: "Putting",
    tagline: "Start putts on line, dial in lag speed, and eliminate three-putts.",
    seoTitle: "Top 25 Best Putting Golf Instruction Videos on YouTube | Strike School Golf",
    seoDescription:
      "The top 25 YouTube putting lessons ranked by Blended Score. Improve start line, green reading, tempo, and lag putting speed to lower your scores fast.",
    intro:
      "Putting accounts for roughly 40% of your strokes in a round, yet the best instruction keeps it remarkably simple: aim the putter face at a spot on your chosen start line, rock your shoulders with quiet wrists, and control distance by varying stroke length rather than hit force.",
    keyFocus: [
      "Square face aim on your intended start line",
      "Pendulum shoulder rock with quiet wrists",
      "Lag speed control via stroke length, not effort",
    ],
    faqs: [
      {
        q: "What are the two most important fundamentals in putting?",
        a: "Starting the ball on your intended line and controlling speed. Aim the putter face at an intermediate spot on your line, rock your shoulders smoothly, and adjust stroke length—not hit force—to control distance.",
      },
      {
        q: "Where should I spend most of my putting practice time?",
        a: "Focus on two zones: short putts inside 6 feet to build start-line confidence, and long lag putts from 25–45 feet to eliminate three-putts by consistently leaving tap-in second putts.",
      },
      {
        q: "Should my wrists hinge during a putting stroke?",
        a: "Most top instructors recommend keeping the wrists quiet so the shoulders drive the stroke, which makes both face angle at impact and distance control far more repeatable under pressure.",
      },
    ],
  },
  {
    slug: "training-aids",
    rawKey: "aids",
    name: "Training Aids",
    shortName: "Training Aids",
    tagline: "Evidence-backed drills using alignment sticks, impact bags, swing trainers, and mirrors.",
    seoTitle: "Top 25 Best Golf Training Aid Videos on YouTube | Strike School Golf",
    seoDescription:
      "The top 25 YouTube golf training aid reviews and drill lessons ranked by Blended Score. Learn how to use alignment sticks, impact bags, Orange Whip, Lag Shot, and putting mirrors.",
    intro:
      "A great training aid gives you instant, unmistakable feedback on one specific swing fault. Across YouTube's highest-engagement training aid lessons, the standouts are simple, proven tools: alignment sticks for aim and path, an impact bag for solid strike position, flexible trainers like Orange Whip or Lag Shot for tempo, and putting mirrors for eye position.",
    keyFocus: [
      "One training aid targeting one specific fault",
      "Instant physical or visual feedback",
      "Alternate aid reps with normal golf shots so feel transfers",
    ],
    faqs: [
      {
        q: "Which golf training aids are actually worth using?",
        a: "Tools that give clear feedback on one fundamental stand out: alignment sticks for aim and swing path, an impact bag for impact position, flexible trainers (such as Orange Whip or Lag Shot) for tempo and sequence, and a putting mirror for eye alignment.",
      },
      {
        q: "How should I practice with a golf training aid so it transfers to the course?",
        a: "Pick one aid for one fault, do a few focused minutes of reps to feel the right movement, and then immediately hit normal shots without the aid so the feel transfers to real swings.",
      },
      {
        q: "Why does one Training Aids video show N/A for likes?",
        a: "We never fabricate or estimate missing YouTube metrics. One video in Training Aids does not have a public like count reported by YouTube, so its Blended Score uses views normalized within the category and displays N/A for likes.",
      },
    ],
  },
];

export const MASTER_LESSON_TAKEAWAYS = [
  {
    num: "01",
    title: "Set up square and relaxed",
    detail:
      "Aim your feet, hips, and shoulders parallel to the target line like railroad tracks, and hold the club with a secure but tension-free grip.",
  },
  {
    num: "02",
    title: "Driver: sweep it and square the face",
    detail:
      "Play the ball forward near your lead heel, strike with a sweeping or slightly upward blow, and fix a slice by returning the clubface square from the inside.",
  },
  {
    num: "03",
    title: "Irons: ball, then turf",
    detail:
      "Strike the ball before the ground. If you hit behind it, check ball position, weight distribution, and posture before changing your swing.",
  },
  {
    num: "04",
    title: "Wedges: pick the shot first",
    detail:
      "Use a chip-and-run when you have green to work with, a pitch when you need carry and stop, and save the flop for tight pins with a good lie.",
  },
  {
    num: "05",
    title: "Putting: start line and speed",
    detail:
      "Aim the putter face at a spot on your line, rock the shoulders with quiet wrists, and control distance with stroke length rather than effort.",
  },
  {
    num: "06",
    title: "Training aids: one aid, one fault",
    detail:
      "Use feedback tools like alignment sticks, an impact bag, a flexible swing trainer, or a putting mirror for a few focused minutes, then hit normal shots.",
  },
];

export const MASTER_LESSON_SCRIPT = [
  {
    chapter: "Opening",
    time: "0:00",
    text: "Welcome to Strike School Golf. If you've ever searched YouTube for golf tips, you know there are thousands of lessons, and many of them disagree. So we looked at the most-watched golf instruction videos across five areas: driver, irons, wedges, putting, and training aids. In the next few minutes, I'll walk you through the ideas that keep coming up again and again, in plain language, so you have one clear plan to take to the range.",
  },
  {
    chapter: "Setup",
    time: "0:25",
    text: "Let's start before the club ever moves. A surprising number of bad shots begin at address. Pick a target, then set your feet, hips and shoulders parallel to the line toward it, the way railroad tracks run. Hold the club with a grip that's secure but not tight. Tension in your hands travels up your arms and slows the club down. Take a balanced posture, bend from the hips, and let your arms hang naturally.",
  },
  {
    chapter: "Driver",
    time: "0:55",
    text: "Now the driver. The driver is different from an iron. With an iron, you hit down on the ball. With a driver, you want a sweeping strike, and often a slightly upward one. So play the ball forward in your stance, near your lead heel, and feel your spine tilt a little away from the target. Many popular driver lessons come back to the same problem: the slice. A slice usually happens when the clubface is open relative to the path the club travels, often because the club comes over the top and across the ball. The most common fix starts with the clubface. Learn to return it square, and let the club approach the ball from the inside. Keep it simple. A short, repeatable routine before every drive beats a head full of swing thoughts.",
  },
  {
    chapter: "Irons",
    time: "1:45",
    text: "With irons, the goal is contact: strike the ball first, then the turf. The best iron lessons keep returning to this idea of ball, then divot. If you're hitting behind the ball, check your setup before you change your swing. Look at where the ball sits in your stance, whether your weight is favoring your back foot, and whether your posture has changed. A simple practice drill is to draw a line on the ground or lay a tee just ahead of the ball, and try to brush the turf on the target side of that line. Start with half swings, and build up speed only when your contact is solid.",
  },
  {
    chapter: "Wedges",
    time: "2:30",
    text: "Around the green, choose the shot before you think about technique. If you have plenty of green to work with, a chip-and-run with less loft is usually the safest choice: land it early and let it roll. When you need the ball to fly farther and stop sooner, use a pitch. Save the flop for when you have very little green and a good lie. For chips, keep your weight a little toward your lead side and let your chest carry the club through, rather than flipping your wrists. For pitch shots from 30 to 100 yards, control distance with the length of your swing, not by swinging harder. In a greenside bunker, hit the sand just behind the ball and let the sand lift it out.",
  },
  {
    chapter: "Putting",
    time: "3:15",
    text: "Putting comes down to two things: starting the ball on line, and controlling speed. Read the putt, pick a spot on your starting line, and aim the putter face at that spot. Make the stroke with your shoulders rocking, keeping your wrists quiet. For distance, change how long your stroke is, not how hard you hit it. Spend most of your practice time on short putts, where confidence is built, and on long lag putts, where the goal is to leave the ball close enough for an easy second putt.",
  },
  {
    chapter: "Training Aids",
    time: "3:50",
    text: "Training aids work best when they give you feedback on one specific problem. Alignment sticks show you where you're actually aimed. An impact bag helps you feel a solid impact position. A flexible swing trainer, like an Orange Whip or a Lag Shot, can help you find tempo and sequence. A putting mirror checks your eye position and alignment. Choose one aid for one fault, use it for a few focused minutes, then hit normal shots so the new feel carries over.",
  },
  {
    chapter: "Closing",
    time: "4:20",
    text: "So here's your plan: set up square and relaxed, sweep the driver and square the face, strike irons ball first, pick the right shot around the green, and putt for start line and speed. Below this video, you'll find the top-ranked lessons in each category, so you can go deeper on whichever part of your game needs it most. See you on the range.",
  },
];

export const SITE_FAQS: { q: string; a: string; category: string; link?: string; linkLabel?: string }[] = [
  {
    category: "Driver",
    q: "How do I stop slicing my driver?",
    a: "Start with the clubface: a slice usually comes from a clubface that is open relative to the club's path, often because the club approaches from outside the target line. Work on returning the face square and approaching the ball from the inside, and use a simple pre-shot routine so the change repeats.",
    link: "/driver",
    linkLabel: "Explore Top 25 Driver Videos",
  },
  {
    category: "Driver",
    q: "What is the difference between a driver swing and an iron swing?",
    a: "With irons you strike down on the ball and take a divot after it; with the driver you make a sweeping, often slightly upward strike off a tee. That is why the ball is played forward near the lead heel for the driver and more centrally for irons.",
    link: "/driver",
    linkLabel: "See Driver Rankings",
  },
  {
    category: "Irons",
    q: "How do I stop hitting behind the ball with my irons?",
    a: "Aim to hit the ball first and the turf second. Fat shots often trace back to setup—such as ball position, weight sitting on the back foot, or posture—so check those fundamentals before overhauling your swing.",
    link: "/irons",
    linkLabel: "Explore Top 25 Iron Videos",
  },
  {
    category: "Wedges",
    q: "What is the easiest chipping technique for beginners?",
    a: "Choose a chip-and-run when you have green to work with: keep your weight slightly toward your lead side, let your chest carry the club through rather than flipping your wrists, and land the ball early so it rolls to the hole.",
    link: "/wedges",
    linkLabel: "Explore Top 25 Wedge Videos",
  },
  {
    category: "Wedges",
    q: "Should I chip or pitch around the green?",
    a: "Chip when the ball can land early and roll out; pitch when you need more carry over an obstacle and a softer landing. Match the shot to the space between you and the hole rather than forcing one technique on every lie.",
    link: "/wedges",
    linkLabel: "See Wedge Rankings",
  },
  {
    category: "Putting",
    q: "How do I improve my putting?",
    a: "Focus on two things: starting the ball on your intended line and controlling speed. Aim the putter face at a spot on your starting line, make the stroke by rocking your shoulders with quiet wrists, and change stroke length rather than effort to control distance.",
    link: "/putting",
    linkLabel: "Explore Top 25 Putting Videos",
  },
  {
    category: "Training Aids",
    q: "Which golf training aids are worth using?",
    a: "Aids that give clear feedback on one fault tend to be the most useful: alignment sticks for aim, an impact bag for impact position, flexible swing trainers such as the Orange Whip or Lag Shot for tempo, and putting mirrors for setup. Pick one aid for one problem and alternate with normal shots.",
    link: "/training-aids",
    linkLabel: "Explore Top 25 Training Aid Videos",
  },
  {
    category: "Rankings",
    q: "How are the videos on Strike School Golf ranked?",
    a: "Each category's Top 25 is ranked by a Blended Score from 0 to 100: 50% log-scaled views, 25% log-scaled likes, and 25% like-to-view engagement ratio, all normalized against the other 24 videos in the same category. All counts come from verified YouTube metadata.",
    link: "/methodology",
    linkLabel: "Read Full Methodology",
  },
  {
    category: "Rankings",
    q: "How often are the YouTube rankings refreshed?",
    a: "Our automated weekly refresh runs every Monday morning to update YouTube view counts, likes, engagement ratios, and Blended Scores across all 125 videos.",
    link: "/methodology",
    linkLabel: "See Refresh Cadence",
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCategoryVideos(slug: CategorySlug): CuratedVideo[] {
  const meta = getCategoryBySlug(slug);
  if (!meta) return [];
  return dataset.categories[meta.rawKey].videos;
}

export function getAllVideos(): (CuratedVideo & { categorySlug: CategorySlug; categoryName: string })[] {
  return CATEGORIES.flatMap((cat) =>
    dataset.categories[cat.rawKey].videos.map((v) => ({
      ...v,
      categorySlug: cat.slug,
      categoryName: cat.name,
    }))
  );
}

export function getTotalViews(videos: CuratedVideo[]): number {
  return videos.reduce((acc, v) => acc + (v.view_count || 0), 0);
}

export function formatCompactNumber(n: number | null | undefined): string {
  if (n == null) return "N/A";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(2).replace(/\.00$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toLocaleString("en-US");
}

export function formatFullNumber(n: number | null | undefined): string {
  if (n == null) return "N/A";
  return n.toLocaleString("en-US");
}

export function formatPercent(n: number | null | undefined): string {
  if (n == null) return "N/A";
  return n.toFixed(2) + "%";
}

export function formatUploadDate(iso: string | null | undefined): string {
  if (!iso) return "N/A";
  const d = new Date(iso + "T00:00:00Z");
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function toIsoDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  let out = "PT";
  if (h > 0) out += h + "H";
  if (m > 0) out += m + "M";
  out += s + "S";
  return out;
}

/* ---------- Contact & newsletter settings ----------
 * Set these in Vercel → Project → Settings → Environment Variables.
 * PUBLIC_CONTACT_EMAIL: the inbox for readers and sponsors (set up forwarding first).
 * PUBLIC_NEWSLETTER_FORM_ACTION: the form "action" URL from your email provider
 *   (e.g. Kit/ConvertKit, Buttondown, MailerLite). Leave empty to hide the signup box.
 * PUBLIC_NEWSLETTER_EMAIL_FIELD: the email input's name the provider expects
 *   ("email" for Buttondown/MailerLite, "email_address" for Kit).
 */
export const CONTACT_EMAIL: string =
  import.meta.env.PUBLIC_CONTACT_EMAIL || "hello@strikeschoolgolf.com";
export const NEWSLETTER_FORM_ACTION: string = import.meta.env.PUBLIC_NEWSLETTER_FORM_ACTION || "";
export const NEWSLETTER_EMAIL_FIELD: string = import.meta.env.PUBLIC_NEWSLETTER_EMAIL_FIELD || "email_address";

export const AFFILIATE_DISCLOSURE =
  "Some gear links on Strike School Golf are affiliate links. If you buy through one, we may earn a commission at no extra cost to you. Commissions never affect a video's Blended Score or rank.";
