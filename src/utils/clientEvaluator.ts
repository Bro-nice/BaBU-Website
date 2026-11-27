import { EvaluationResponse } from "../types";

export function evaluateLocally(
  journal: string,
  date: string
): EvaluationResponse {
  const text = journal.trim();
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Contextual signals (evaluating the day holistically, not tallying tasks)
  const hasDeepWork =
    /(stud(y|ied|ying)|work(ed|ing)|draft|project|code|cod(ing|ed)|revis(ed|ion)|read|flashcard|practic(e|ed)|finish(ed)?|complet(ed)?|deliverable|wrote|write)/i.test(
      lower
    );
  const hasMovementOrHealth =
    /(gym|jog|run|walk(ed)?|yoga|stretch|exercis(e|ed)|workout|park|fresh air|sleep|slept|dinner|cooked|healthy|rest|recharg(e|ed))/i.test(
      lower
    );
  const hasSocialOrCare =
    /(family|mom|dad|mother|father|friend|partner|helped|clinic|hospital|care|call(ed)?|dog)/i.test(
      lower
    );
  const hasDistraction =
    /(scroll(ed|ing)?|tiktok|youtube|reddit|instagram|reels|procrastinat|binge|wasted|avoid(ed|ing)|slump|slipped)/i.test(
      lower
    );
  const hasCrisisOrHardship =
    /(emergency|urgent|sick|dizz|ill|crisis|exhausted|burnout|overwhelm|grief|hard day|tough)/i.test(
      lower
    );
  const hasDeliberateRecovery =
    /(recharge|guilt-free|prevent burnout|rest day|took today)/i.test(lower);
  const hasSelfAwareness =
    /(caught myself|guilty|frustrated|realized|need to|at least|grounded|ready)/i.test(
      lower
    );

  let score = 64;
  if (wordCount >= 45) score += 4;
  if (hasDeepWork) score += 10;
  if (hasMovementOrHealth) score += 7;
  if (hasSocialOrCare) score += 5;
  if (hasSelfAwareness) score += 4;

  // Context & Fairness: distinguish deliberate avoidance from hardship or intentional recovery
  if (hasDistraction && !hasCrisisOrHardship && !hasDeliberateRecovery) {
    score -= hasDeepWork ? 7 : 14;
  }
  if (hasCrisisOrHardship && hasSocialOrCare) {
    score = Math.max(score, 72);
  }
  if (hasDeliberateRecovery && hasMovementOrHealth) {
    score = Math.max(score, 80);
  }

  score = Math.max(32, Math.min(94, Math.round(score)));

  let emoji = "🙂";
  let title = "Honest Reflection & Steady Effort";
  if (score >= 90) {
    emoji = "😄";
    title = "Focused Execution & Balanced Rhythm";
  } else if (score >= 75) {
    emoji = "👍";
    title = hasDeliberateRecovery
      ? "Intentional Rest & Recovery"
      : "Strong Progress With Healthy Balance";
  } else if (score >= 60) {
    emoji = "🙂";
    title = hasCrisisOrHardship
      ? "Resilient Effort Through Unexpected Obstacles"
      : "Meaningful Progress With Room to Tighten Focus";
  } else if (score >= 40) {
    emoji = "🌱";
    title = "Challenging Day With Clear Recovery Paths";
  } else {
    emoji = "💪";
    title = "Heavy Headwinds & Fresh Start Tomorrow";
  }

  // Personalized summary
  const summaryParts: string[] = [];
  if (hasCrisisOrHardship && hasSocialOrCare) {
    summaryParts.push(
      `Your plans for ${date} were interrupted by real-world responsibilities that required showing up for someone you care about.`
    );
  } else if (hasDeliberateRecovery) {
    summaryParts.push(
      `You treated ${date} as an intentional recovery day—protecting your long-term energy rather than forcing unproductive busywork.`
    );
  } else if (hasDeepWork && hasDistraction) {
    summaryParts.push(
      `On ${date}, you put in genuine focused effort despite running into pockets of distraction and digital pull.`
    );
  } else if (hasDeepWork) {
    summaryParts.push(
      `On ${date}, you showed solid follow-through on your core priorities and maintained intentional momentum.`
    );
  } else {
    summaryParts.push(
      `Across your ${wordCount}-word reflection for ${date}, you stepped back to look honestly at how your time and energy unfolded.`
    );
  }

  if (hasMovementOrHealth && !hasCrisisOrHardship) {
    summaryParts.push(
      "Including physical care, movement, or proper rest kept the day grounded rather than one-dimensional."
    );
  } else if (hasDistraction && !hasDeliberateRecovery) {
    summaryParts.push(
      "Unplanned screen time ate into parts of your focus window, though catching it early gives you clear leverage tomorrow."
    );
  }

  // Genuine strength
  let strength =
    "Candid self-reflection—taking the time to examine both wins and friction without making excuses.";
  if (hasCrisisOrHardship && hasSocialOrCare) {
    strength =
      "Composure and dependability under unexpected pressure, prioritizing what truly mattered in the moment.";
  } else if (hasDeliberateRecovery) {
    strength =
      "Self-awareness to rest proactively before burnout sets in, paired with healthy offline recharging.";
  } else if (hasDeepWork && hasMovementOrHealth) {
    strength =
      "Balancing meaningful work or study output alongside physical movement and personal wellbeing.";
  } else if (hasDeepWork) {
    strength =
      "Pushing through initial resistance to complete substantive, focused work.";
  }

  // Actionable improvements (3-4 items)
  const improvements: string[] = [];
  if (hasDistraction) {
    improvements.push(
      "Place your phone in another room or enable focus mode during your first 45-minute work block tomorrow."
    );
  } else {
    improvements.push(
      "Identify your single highest-impact priority tonight so tomorrow morning starts with zero decision fatigue."
    );
  }

  if (hasCrisisOrHardship) {
    improvements.push(
      "Keep tomorrow's task list intentionally light—pick one small anchor task so you can recover mentally."
    );
  } else if (!hasMovementOrHealth) {
    improvements.push(
      "Schedule a 20-minute screen-free walk or stretch break mid-afternoon to prevent mental fatigue."
    );
  } else {
    improvements.push(
      "Protect the transition between work and evening downtime with a clear shutdown cue."
    );
  }

  if (hasDeepWork) {
    improvements.push(
      "Front-load your toughest cognitive task in the first 90 minutes before checking messages or feeds."
    );
  } else {
    improvements.push(
      "Set a tiny 15-minute minimum threshold on your main goal tomorrow to build frictionless momentum."
    );
  }

  // Tomorrow challenge
  let tomorrowChallenge =
    "Complete one focused 45-minute session on your top priority before opening entertainment or social feeds.";
  if (hasCrisisOrHardship) {
    tomorrowChallenge =
      "Give yourself 20 minutes of quiet recovery time and finish just one realistic priority before noon.";
  } else if (hasDeliberateRecovery) {
    tomorrowChallenge =
      "Carry today's restored energy into a clean 45-minute morning focus block tomorrow.";
  } else if (hasDistraction) {
    tomorrowChallenge =
      "Keep your phone outside arm's reach during your first 45-minute study or work block tomorrow.";
  }

  return {
    score,
    emoji,
    title,
    summary: summaryParts.join(" "),
    strength,
    improvements,
    tomorrow_challenge: tomorrowChallenge,
    encouragement: "This is where you are today. You can improve from here.",
  };
}
