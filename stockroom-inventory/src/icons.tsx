import type { SVGProps } from 'react';
export type IconName = 'box'|'grid'|'chart'|'activity'|'plus'|'search'|'download'|'chevron'|'more'|'edit'|'trash'|'close'|'menu'|'warning'|'check'|'arrow'|'refresh'|'dollar'|'layers'|'filter';
const paths:Record<IconName,React.ReactNode>={
 box:<><path d="m12 3 9 5-9 5-9-5Z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/></>,
 grid:<><rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.2"/></>,
 chart:<><path d="M4 4v16h16M8 15v-4m4 4V7m4 8v-6"/></>,
 activity:<path d="M3 12h4l3-7 4 14 3-7h4"/>,
 plus:<path d="M12 5v14M5 12h14"/>,
 search:<><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></>,
 download:<><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></>,
 chevron:<path d="m7 10 5 5 5-5"/>,
 more:<><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
 edit:<><path d="m15 5 4 4M4 20l5-1 11-11-4-4L5 15Z"/></>,
 trash:<><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v6m4-6v6"/></>,
 close:<path d="m6 6 12 12M18 6 6 18"/>,
 menu:<path d="M4 6h16M4 12h16M4 18h16"/>,
 warning:<><path d="m12 3 10 17H2Z"/><path d="M12 9v4m0 3h.01"/></>,
 check:<path d="m5 12 4 4L19 6"/>,
 arrow:<path d="m8 10 4-4 4 4M12 6v12"/>,
 refresh:<><path d="M20 11a8 8 0 1 0-2.3 6.2M20 4v7h-7"/></>,
 dollar:<><path d="M12 3v18M17 7H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H7"/></>,
 layers:<><path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5"/></>,
 filter:<><path d="M4 7h16M7 12h10m-7 5h4"/></>,
};
export function Icon({name,...props}:{name:IconName}&SVGProps<SVGSVGElement>){return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>}
