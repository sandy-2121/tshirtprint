// Kinetic heading: each letter is animated by GSAP
export default function Title({ as: Tag = 'h2', text }) {
  return (
    <Tag aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="w">{[...word].map((c, j) => <span className="l" key={j}>{c}</span>)}</span>{' '}
        </span>
      ))}
    </Tag>
  );
}
