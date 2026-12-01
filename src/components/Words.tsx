import { Fragment, type CSSProperties } from 'react';

/** Word-by-word reveal. Wrap a word in *asterisks* to highlight it with the accent color. */
export default function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(' ').map((word, i) => {
        const em = word.includes('*');
        const clean = word.replace(/\*/g, '');
        return (
          <Fragment key={i}>
            <span className="w" style={{ '--d': start + i } as CSSProperties}>
              {em ? <em>{clean}</em> : clean}
            </span>{' '}
          </Fragment>
        );
      })}
    </>
  );
}
