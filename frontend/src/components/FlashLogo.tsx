export default function FlashLogo({ className = "" }: { className?: string }) {
  return (
    <span className={`flash-logo ${className}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M23.6 2.5 9.2 21h8.4l-2 16.5L31.1 16.8h-8.7l1.2-14.3Z" fill="currentColor" />
      </svg>
    </span>
  );
}
