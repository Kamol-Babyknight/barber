import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { addDays, startOfToday, isSameDay, isWeekend, format } from "date-fns";
import ru from "date-fns/locale/ru";

// Clean Urban+ — Date Picker (только календарь)
// Пресеты: Сегодня / Завтра / На выходных / Любая дата
// Без переключателей RU/UZ, локаль: RU
// Стиль — Tailwind + лёгкая подстройка react-day-picker

const Tokens = () => (
  <style>{`
    :root{
      --c-primary:#2563EB;
      --c-primary-hover:#1D4ED8;
      --c-mint:#10B981;
      --c-ink-900:#0B0F14; --c-ink-600:#334155; --c-ink-500:#64748B;
      --c-stroke:#E5E7EB;  --c-stroke-subtle:#CBD5E1;
      --c-surface:#FFFFFF; --c-surface-2:#F8FAFC;
    }
    .rdp { --rdp-accent: var(--c-primary); --rdp-outline: 0; font-size:13px; }
    .rdp .rdp-caption_label{ font-weight:600; }
    .rdp .rdp-day{ border-radius:10px; padding:4px 0; margin:2px; min-height:32px; }
    .rdp .rdp-day:hover{ background: var(--c-surface-2); }
    .rdp .rdp-day_selected{ background: var(--c-primary); color:#fff; }
    .rdp .rdp-nav_button{ border-radius:10px; }
  `}</style>
);

export type DatePickerProps = {
  value?: Date | null;
  onChange?: (d: Date | null) => void;
  fromDate?: Date; // по умолчанию сегодня
  className?: string;
};

export const DatePicker: React.FC<DatePickerProps> = ({
  value = null,
  onChange,
  fromDate,
  className = "",
}) => {
  const today = startOfToday();
  const [date, setDate] = useState<Date | undefined>(value ?? undefined);
  const selected = date ?? null;
  const _from = fromDate ?? today;

  const presets = [
    { key:"today",    label: "Сегодня",     get: () => today },
    { key:"tomorrow", label: "Завтра",      get: () => addDays(today, 1) },
    { key:"weekend",  label: "На выходных", get: () => {
        const d = new Date(today);
        for (let i = 0; i < 7; i++) { const c = addDays(d, i); if (isWeekend(c)) return c; }
        return addDays(today, 6);
      }
    },
    { key:"any",      label: "Любая дата",  get: () => (date ?? today) }
  ];

  const apply = (d: Date | undefined) => {
    setDate(d ?? undefined);
    onChange?.(d ?? null);
  };

  return (
    <div className={"w-full " + className}>
      <Tokens/>
      <div className="rounded-xl border border-[color:var(--c-stroke)] bg-white shadow-sm p-3">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-[13px] uppercase tracking-wide text-[color:var(--c-ink-500)]">Выбор даты</div>
          <div className="text-sm text-[color:var(--c-ink-600)]">
            {selected ? (
              <span>Вы выбрали: <b>{format(selected, "d MMM", { locale: ru })}</b></span>
            ) : (
              <span className="opacity-70">Ничего не выбрано</span>
            )}
          </div>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          {presets.map((p)=>{
            const active = date && isSameDay(date, p.get());
            return (
              <button key={p.key} onClick={()=>apply(p.get())}
                className={`px-3 py-1.5 rounded-full border text-sm transition ${active ? "bg-[color:var(--c-primary)] text-white border-transparent" : "bg-white hover:bg-[color:var(--c-surface-2)] text-[color:var(--c-ink-600)] border-[color:var(--c-stroke)]"}`}>
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-[color:var(--c-stroke)] p-2">
          <DayPicker
            mode="single"
            selected={date}
            onSelect={(d)=>apply(d ?? undefined)}
            fromDate={_from}
            showOutsideDays
            weekStartsOn={1}
            locale={ru}
            modifiers={{ weekend:(d)=>isWeekend(d), today:(d)=>isSameDay(d,today) }}
            modifiersClassNames={{
              weekend: "text-[color:var(--c-mint)] font-medium",
              today: "after:content-[''] after:block after:w-1.5 after:h-1.5 after:rounded-full after:bg-[color:var(--c-primary)] after:mx-auto after:mt-1"
            }}
          />
        </div>
      </div>
    </div>
  );
};
