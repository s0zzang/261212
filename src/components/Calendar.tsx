import { SectionTitle } from "./common/SectionTitle";
import { getDaysUntilWedding } from "../lib/weddingDate";

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

const CALENDAR_WEEKS: (number | null)[][] = [
  [null, null, 1, 2, 3, 4, 5],
  [6, 7, 8, 9, 10, 11, 12],
  [13, 14, 15, 16, 17, 18, 19],
  [20, 21, 22, 23, 24, 25, 26],
  [27, 28, 29, 30, 31, null, null],
];

const WEDDING_DAY = 12;

export const Calendar = () => {
  const daysUntilWedding = getDaysUntilWedding();

  return (
    <section className="section sec-calendar">
      <SectionTitle eyebrow="Calendar" title="예식 일정" />

      <div className="font-jost flex items-end justify-between pt-3">
        <p className="text-5xl font-light tracking-tight">12.12</p>
        <p className="text-sm tracking-[0.2em] text-gray-500">2026</p>
      </div>

      <p className="font-jost mt-3 text-xs tracking-widest text-gray-500 uppercase">
        Saturday 12:00 PM
      </p>

      <div className="font-jost mt-9">
        <div className="grid grid-cols-7 border-b border-black/30 pb-3">
          {WEEKDAY_LABELS.map((label, index) => (
            <span
              key={`${label}-${index}`}
              className="text-subtitle text-center tracking-widest text-gray-500"
            >
              {label}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {CALENDAR_WEEKS.map((week, weekIndex) => (
            <div key={weekIndex} className="grid grid-cols-7">
              {week.map((day, dayIndex) => (
                <div
                  key={dayIndex}
                  className="flex items-center justify-center"
                >
                  {day && (
                    <span
                      className={`flex h-8 w-8 items-center justify-center text-xs ${
                        day === WEDDING_DAY
                          ? "bg-gray-300 font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {day}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-8 text-center text-sm">
        승하 <span className="font-windsong mr-1.5 text-gray-500">and</span>{" "}
        소정의 결혼식이 <span className="font-bold">{daysUntilWedding}일</span>{" "}
        남았습니다.
      </p>
    </section>
  );
};
