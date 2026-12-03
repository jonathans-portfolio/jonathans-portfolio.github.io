/** Re-mounts on every navigation, so each page fades up instead of a covering screen. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
