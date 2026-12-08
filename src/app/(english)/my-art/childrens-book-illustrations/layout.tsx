export { metadata } from './metadata';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div style={{ background: '#fff9ec', minHeight: '100vh' }}>{children}</div>;
}
