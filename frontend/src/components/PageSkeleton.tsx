import Image from "next/image";

// Shown by Next.js while a website page is still loading. Fast pages never
// show anything: the spinning Sanjeevani emblem only fades in when a page
// takes longer than about half a second (see .page-loader in globals.css).
export default function PageSkeleton() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <div className="page-loader-mark" aria-hidden="true">
        <span className="page-loader-ring" />
        <Image className="page-loader-logo" src="/logo-emblem.png" alt="" width={72} height={72} priority />
      </div>
      <span className="page-loader-text">Sanjeevani Group</span>
      <span className="visually-hidden">Loading the page…</span>
    </div>
  );
}
