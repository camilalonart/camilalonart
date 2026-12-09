export { metadata } from './metadata';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div style={{ background: '#111111', minHeight: '100vh' }}>{children}</div>;
}
