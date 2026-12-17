export default function Template({ children }: { children: React.ReactNode }) {
  // A template is rebuilt on every navigation, so each new page fades in.
  return <div className="page-enter">{children}</div>;
}
