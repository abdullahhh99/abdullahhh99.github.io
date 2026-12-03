import type { ReactNode } from 'react';

type Props = {
  id: string;
  title: string;
  aside: ReactNode;
  bodyClass?: string;
  children: ReactNode;
};

// Two-column section: heading and a short note on the left, content on the right.
export default function Section({ id, title, aside, bodyClass, children }: Props) {
  return (
    <section className="block" id={id}>
      <div className="wrap head">
        <div>
          <h2>{title}</h2>
          <p className="aside">{aside}</p>
        </div>
        <div className={bodyClass ? `body ${bodyClass}` : 'body'}>{children}</div>
      </div>
    </section>
  );
}

// Opens outside links in a new tab.
export function Ext({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
