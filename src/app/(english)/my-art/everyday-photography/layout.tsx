export { metadata } from './metadata';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div style={{ background: '#191c1b', minHeight: '100vh' }}>{children}</div>;
}
