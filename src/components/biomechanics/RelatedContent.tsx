import {ArrowRight, Bone, Dumbbell, ClipboardList} from 'lucide-react';
import {Link} from 'react-router-dom';
import {navigationPaths} from '../../utils/langUrlHelper';

type RegionKey = 'shoulder' | 'knee' | 'hip' | 'ankle-foot' | 'elbow-wrist-hand' | 'spine' | 'pelvis';

const REGION_MAP: Record<RegionKey, {protocolRegion: string; exerciseSlug: string; anatomyQuery?: string; en: string; ar: string}> = {
  shoulder: {protocolRegion: 'Shoulder', exerciseSlug: 'shoulder', anatomyQuery: 'Shoulder', en: 'Shoulder', ar: 'الكتف'},
  knee: {protocolRegion: 'Knee', exerciseSlug: 'knee', anatomyQuery: 'Knee', en: 'Knee', ar: 'الركبة'},
  hip: {protocolRegion: 'Hip', exerciseSlug: 'hip', anatomyQuery: 'Hip', en: 'Hip', ar: 'الورك'},
  'ankle-foot': {protocolRegion: 'Ankle', exerciseSlug: 'ankle-foot', anatomyQuery: 'Ankle', en: 'Ankle and foot', ar: 'الكاحل والقدم'},
  'elbow-wrist-hand': {protocolRegion: 'Elbow', exerciseSlug: 'elbow-wrist-hand', anatomyQuery: 'Elbow', en: 'Elbow and wrist', ar: 'الكوع والرسغ'},
  spine: {protocolRegion: 'Spine', exerciseSlug: 'spine', anatomyQuery: 'Spine', en: 'Spine', ar: 'العمود الفقري'},
  pelvis: {protocolRegion: 'Pelvis', exerciseSlug: 'hip', anatomyQuery: 'Pelvis', en: 'Pelvis', ar: 'الحوض'},
};

/** Turns a lesson's region list into links into the protocol library, the exercise library and anatomy. */
export default function RelatedContent({regions, lang}: {regions: string[]; lang: 'en' | 'ar'}) {
  const isAr = lang === 'ar';
  const items = regions
    .map((region) => ({key: region as RegionKey, map: REGION_MAP[region as RegionKey]}))
    .filter((item) => Boolean(item.map));
  if (!items.length) return null;

  return (
    <section className="mt-14 border-t border-line pt-8">
      <h2 className="text-sm font-black uppercase tracking-[0.18em] text-ink-soft">
        {isAr ? 'طبّقها على الحالات' : 'Apply it to cases'}
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map(({key, map}) => (
          <div key={key} className="rounded-2xl border border-line bg-white/70 p-5">
            <div className="text-base font-black text-ink">{isAr ? map.ar : map.en}</div>
            <div className="mt-3 space-y-2 text-sm">
              <Link
                to={`${navigationPaths.injuries(lang)}?region=${encodeURIComponent(map.protocolRegion)}`}
                className="flex items-center gap-2 text-ink-soft transition hover:text-ink"
              >
                <ClipboardList className="h-4 w-4" />
                {isAr ? 'بروتوكولات هذه المنطقة' : 'Protocols for this region'}
                <ArrowRight className="ms-auto h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
              <Link
                to={navigationPaths.exercisesMuscle(lang, map.exerciseSlug)}
                className="flex items-center gap-2 text-ink-soft transition hover:text-ink"
              >
                <Dumbbell className="h-4 w-4" />
                {isAr ? 'تمارين هذه المنطقة' : 'Exercises for this region'}
                <ArrowRight className="ms-auto h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
              <Link
                to={navigationPaths.anatomy(lang)}
                className="flex items-center gap-2 text-ink-soft transition hover:text-ink"
              >
                <Bone className="h-4 w-4" />
                {isAr ? 'تشريح العضلات' : 'Muscle anatomy'}
                <ArrowRight className="ms-auto h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
