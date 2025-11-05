import React from 'react';
import { Link } from 'react-router-dom';
import { pickCover } from '@shared/lib/pickCover';
import type { Venue } from '@entities/venue/model/types';

type Props = { item: Venue; className?: string };

export const VenueCard: React.FC<Props> = ({ item, className }) => {
  const anyItem: any = item;
  const id = String(anyItem?.id ?? anyItem?.slug ?? '');
  const cover = pickCover(anyItem);
  const title = anyItem?.title ?? anyItem?.name ?? 'Заведение';
  const location = [anyItem?.city, anyItem?.district].filter(Boolean).join(', ');

  const to = {
    pathname: `/venue/${encodeURIComponent(id)}`,
    search: cover ? `?cover=${encodeURIComponent(cover)}` : '',
  } as const;

  return (
    <Link
      to={to}
      className={[
        'group w-[348px] h-[340px] shrink-0 rounded-2xl bg-white',
        'border border-black/5 shadow-[0_4px_20px_rgba(0,0,0,0.05)]',
        'hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:border-black/10',
        'transition-all flex flex-col',
        className ?? '',
      ].join(' ')}
      aria-label={title}
    >
      <div className="h-[170px] relative overflow-hidden rounded-t-2xl border-b border-black/5">
        <div className="absolute inset-0 rounded-t-2xl bg-gradient-to-b from-black/[0.03] to-transparent pointer-events-none" />
        <img
          src={cover}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform group-hover:scale-105"
        />
      </div>

      <div className="px-5 pb-5 pt-3 flex-1 flex flex-col">
        <h3 className="text-[17px] font-semibold text-slate-900 line-clamp-2 min-h-[44px]">
          {title}
        </h3>

        <Metrics
          rating={anyItem?.rating}
          reviews={anyItem?.reviews}
          views={anyItem?.views}
          comments={anyItem?.comments}
        />

        {location && (
          <div className="mt-1 text-sm text-slate-600 line-clamp-1 flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="11" r="2.5" fill="currentColor"/>
            </svg>
            <span>{location}</span>
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-2">
          {(anyItem?.tags ?? []).slice(0, 2).map((t: string) => (
            <span key={t} className="px-3 py-1 rounded-full border text-xs bg-white">{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
};

const Metrics: React.FC<{
  rating?: number; reviews?: number; views?: number; comments?: number;
}> = ({ rating, reviews, views, comments }) => {
  if (rating == null && reviews == null && views == null && comments == null) return null;
  return (
    <div className="mt-1 flex items-center gap-5 text-[13px]">
      <span className="inline-flex items-center gap-1">
        <svg className="text-yellow-500" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 17.27 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21 12 17.27Z" fill="currentColor"/>
        </svg>
        {rating != null && <span className="font-medium text-slate-900">{Number(rating).toFixed(1)}</span>}
        {reviews != null && <span className="text-slate-600">({reviews.toLocaleString('ru-RU')})</span>}
      </span>

      {views != null && (
        <span className="inline-flex items-center gap-1 text-slate-600">
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="12" r="2.5" fill="currentColor"/>
          </svg>
          <span>{Number(views).toLocaleString('ru-RU')}</span>
        </span>
      )}

      {comments != null && (
        <span className="inline-flex items-center gap-1 text-slate-600">
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 15a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>{Number(comments).toLocaleString('ru-RU')}</span>
        </span>
      )}
    </div>
  );
};
