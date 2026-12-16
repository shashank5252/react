import { useEffect, useRef } from 'react';

export default function PageHeading({ title, description, children }) {
  const heading = useRef(null);

  useEffect(() => {
    document.title = `${title} | StudentBook`;
    heading.current.focus();
  }, [title]);

  return (
    <section className="page-heading">
      <div>
        <p className="eyebrow">A PLACE FOR EVERY STUDENT</p>
        <h1 ref={heading} tabIndex={-1}>{title}</h1>
        <p className="subtitle">{description}</p>
      </div>
      {children}
    </section>
  );
}
