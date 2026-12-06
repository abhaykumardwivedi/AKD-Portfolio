import { useState } from 'react';
import { site } from '../../content/site.js';
import { fill } from '../../lib/text.js';

const P = site.demos.planner;
const U = site.ui.work.planner;
const TODAY = P.today; // day 4
const DAYS = P.topics.length; // 6
const CYCLE = ['pending', 'done', 'partial', 'skipped'];

const start = () => ({
  status: [...P.startStatus], // check-in for each day
  topics: [...P.topics], // what each day covers (re-planning changes days 4 to 6)
  moved: P.topics.map(() => false), // past days whose topic was already handed on
  note: null, // a one-off message after "Re-plan" (replaces the status line until the next change)
});

// Days before today that are still pending are overdue.
const isOverdue = (status, i) => i + 1 < TODAY && status === 'pending';

// Demo 3: a SIMPLIFIED model of BrainBarter's study planner. In the real app, Gemini writes the new plan.
export default function PlannerDemo() {
  const [s, setS] = useState(start);

  const cycleDay = (i) =>
    setS((prev) => {
      const status = [...prev.status];
      const moved = [...prev.moved];
      status[i] = CYCLE[(CYCLE.indexOf(status[i]) + 1) % CYCLE.length];
      moved[i] = false;
      return { ...prev, status, moved, note: null };
    });

  const replan = () =>
    setS((prev) => {
      const status = [...prev.status];
      const moved = [...prev.moved];
      const topics = [...prev.topics];
      // 1. Every past day that is not done (and not already moved) hands its topic on.
      const carry = [];
      for (let i = 0; i < TODAY - 1; i++) {
        if (status[i] !== 'done' && !moved[i]) {
          carry.push(P.topics[i]);
          moved[i] = true;
          if (status[i] === 'pending') status[i] = 'skipped';
        }
      }
      if (!carry.length) return { ...prev, note: { kind: 'nothing' } };
      // 2. Pool those topics with everything already planned for today onward...
      const all = [...carry];
      for (let i = TODAY - 1; i < DAYS; i++) all.push(...topics[i].split(' + '));
      // 3. ...and spread the pool evenly over the remaining days. Finished days are never touched.
      const n = DAYS - TODAY + 1;
      for (let k = 0; k < n; k++)
        topics[TODAY - 1 + k] = all
          .slice(Math.floor((k * all.length) / n), Math.floor(((k + 1) * all.length) / n))
          .join(' + ');
      return { status, moved, topics, note: { kind: 'replanned', n: carry.length } };
    });

  // The status line: days done, streak, and whether the student is behind.
  const done = s.status.filter((x) => x === 'done').length;
  let streak = 0;
  for (const x of s.status) {
    if (x === 'done') streak++;
    else break; // the streak counts from day 1 until the first day that is not done
  }
  // Behind = two or more past days in a row are still pending.
  let run = 0;
  let behind = false;
  for (let i = 0; i < TODAY - 1; i++) {
    if (s.status[i] === 'pending') {
      if (++run >= 2) behind = true;
    } else run = 0;
  }

  let line;
  if (s.note?.kind === 'nothing')
    line = (
      <>
        <b>{U.nothing}</b> {U.nothingText}
      </>
    );
  else if (s.note?.kind === 'replanned')
    line = (
      <>
        <b>{U.replanned}</b>{' '}
        {fill(U.replannedText, { n: s.note.n, topics: s.note.n > 1 ? U.topicMany : U.topicOne, from: TODAY, to: DAYS })}
      </>
    );
  else
    line = (
      <>
        <b>{fill(U.progress, { done, total: DAYS })}</b> · {fill(U.streak, { n: streak })} ·{' '}
        {behind ? (
          <>
            <b>{U.behind}</b> {U.behindText}
          </>
        ) : (
          U.onTrack
        )}
      </>
    );

  return (
    <div className="demo" id="plan">
      <p className="lbl">
        <b>{P.label[0]}</b> {P.label[1]}
      </p>
      <div className="days">
        {s.status.map((status, i) => {
          const day = i + 1;
          const over = isOverdue(status, i);
          const tag = s.moved[i] ? U.status.moved : over ? U.status.overdue : U.status[status];
          const heading = fill(U.day, { n: day }) + (day === TODAY ? ` · ${U.today}` : '');
          return (
            <button
              key={day}
              type="button"
              className={'day' + (day === TODAY ? ' today' : '') + (over ? ' over' : '')}
              data-s={status}
              aria-label={fill(U.dayLabel, { n: day, topic: s.topics[i], status: tag })}
              onClick={() => cycleDay(i)}
            >
              <b>{heading}</b>
              <span>{s.topics[i]}</span>
              <i>{tag}</i>
            </button>
          );
        })}
      </div>
      <div className="dbtns">
        <button type="button" className="dbtn" onClick={replan}>
          {P.buttons.replan}
        </button>
        <button type="button" className="dbtn" onClick={() => setS(start())}>
          {P.buttons.reset}
        </button>
      </div>
      <p className={'dout ' + (behind ? 'bad' : 'ok')} aria-live="polite">
        {line}
      </p>
    </div>
  );
}
