import {API_ENDPOINTS, apiFetch} from '../config/api';
import {COURSES, GALLERY_ITEMS, PROGRAM_DETAILS} from '../data/academyData';
import {CourseDetail, GalleryItem} from '../types';

export interface LiveProgramItem {
  _id?: string;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  points: string[];
  imageUrl?: string;
  isPublished: boolean;
}

export async function fetchLiveCourses(): Promise<CourseDetail[]> {
  try {
    const res = await apiFetch(API_ENDPOINTS.courses);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.data)) {
        return data.data.map((c: any) => ({
          id: (c.code || c.id || 'NEET') as CourseDetail['id'],
          number: c.number || 'Course',
          title: c.title || c.code,
          subtitle: c.subtitle || '',
          description: c.description || '',
          subjects: Array.isArray(c.subjects) ? c.subjects : [],
          highlights: Array.isArray(c.highlights) ? c.highlights : [],
          feeLongTerm: Number(c.feeLongTerm) || 0,
          feeCrash: Number(c.feeCrash) || 0,
          registrationFee: Number(c.registrationFee) || 2000,
          feeIncludes: Array.isArray(c.feeIncludes) ? c.feeIncludes : [],
          image: c.imageUrl || COURSES[0].image,
          imageAlt: c.imageAlt || c.title,
          accentGradient: c.accentGradient || 'from-[#B91C1C] to-[#D41922]',
          accentText: c.accentText || 'text-[#D41922]',
          accentBg: c.accentBg || 'bg-red-50 dark:bg-red-950/40',
        }));
      }
    }
  } catch (err) {
    console.warn('[LiveAPI] Could not fetch live courses, falling back to local data.');
  }
  return COURSES;
}

export async function fetchLivePrograms(): Promise<LiveProgramItem[]> {
  try {
    const res = await apiFetch(API_ENDPOINTS.programs);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.data)) {
        return data.data.map((p: any) => ({
          _id: p._id,
          code: p.code || 'Long-Term',
          title: p.title,
          subtitle: p.subtitle,
          summary: p.summary,
          points: Array.isArray(p.points) ? p.points : [],
          imageUrl: p.imageUrl || '',
          isPublished: p.isPublished !== false,
        }));
      }
    }
  } catch (err) {
    console.warn('[LiveAPI] Could not fetch live programs, falling back to local data.');
  }
  return [
    {
      code: 'Long-Term',
      title: PROGRAM_DETAILS.longTerm.title,
      subtitle: PROGRAM_DETAILS.longTerm.subtitle,
      summary: PROGRAM_DETAILS.longTerm.summary,
      points: PROGRAM_DETAILS.longTerm.points,
      isPublished: true,
    },
    {
      code: 'Crash Course',
      title: PROGRAM_DETAILS.crashCourse.title,
      subtitle: PROGRAM_DETAILS.crashCourse.subtitle,
      summary: PROGRAM_DETAILS.crashCourse.summary,
      points: PROGRAM_DETAILS.crashCourse.points,
      isPublished: true,
    },
  ];
}

export async function fetchLiveGallery(category?: string): Promise<GalleryItem[]> {
  try {
    const url =
      category && category !== 'All'
        ? `${API_ENDPOINTS.gallery}?category=${encodeURIComponent(category)}`
        : API_ENDPOINTS.gallery;
    const res = await apiFetch(url);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.data)) {
        return data.data.map((item: any) => ({
          id: item._id || item.id,
          title: item.title,
          category: item.category as GalleryItem['category'],
          caption: item.caption || '',
          image: item.imageUrl || item.image,
          aspectClass: item.aspectClass || 'aspect-[4/3]',
        }));
      }
    }
  } catch (err) {
    console.warn('[LiveAPI] Could not fetch live gallery, falling back to local data.');
  }
  return category && category !== 'All' ? GALLERY_ITEMS.filter((g) => g.category === category) : GALLERY_ITEMS;
}

export async function fetchLiveAdmission(): Promise<any | null> {
  try {
    const res = await apiFetch(API_ENDPOINTS.admission);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.data) && data.data.length > 0) {
        return data.data[0];
      }
    }
  } catch (err) {
    console.warn('[LiveAPI] Could not fetch live admission notice.');
  }
  return null;
}
