import Moment from "../courageMoment/courageMoment.model.js";
import Study from "../studySession/studySession.model.js";
import Review from "../review/review.model.js";

const MOMENT_KINDS = ["courage", "assertive", "boundary", "win"];
export const KINDS = [...MOMENT_KINDS, "study", "review"];
const upTo = (dateKey) => (dateKey ? { dateKey: { $lte: dateKey } } : {});
const order = { dateKey: -1, createdAt: -1 };

// Each source is queried separately, then merged in the service.
export const load = async (userId, { kind, cursorDate, take }) => {
  const q = { userId, ...upTo(cursorDate) };
  const wantMoments = !kind || MOMENT_KINDS.includes(kind), wantStudy = !kind || kind === "study", wantReviews = !kind || kind === "review";
  const [moments, studies, reviews] = await Promise.all([
    wantMoments ? Moment.find(kind ? { ...q, kind } : q).sort(order).limit(take).lean() : [],
    wantStudy ? Study.find(q).sort(order).limit(take).lean() : [],
    wantReviews ? Review.find({ ...q, valuesMoment: { $exists: true, $nin: ["", null] } }).sort(order).limit(take).lean() : [],
  ]);
  return { moments, studies, reviews };
};

export const stats = async (userId) => {
  const [moments, studies, reflections, first] = await Promise.all([
    Moment.countDocuments({ userId }),
    Study.find({ userId }).select("minutes").lean(),
    Review.countDocuments({ userId, valuesMoment: { $exists: true, $nin: ["", null] } }),
    Moment.findOne({ userId }).sort({ dateKey: 1 }).select("dateKey").lean(),
  ]);
  return { moments, studySessions: studies.length, studyMinutes: studies.reduce((n, s) => n + s.minutes, 0), reflections, since: first?.dateKey || null };
};
