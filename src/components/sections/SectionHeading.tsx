import { BlurText } from '../reactbits';

export function SectionHeading({ title }: { title: string }) {
  return (
    <div className="heading">
      <BlurText text={title} key={title} />
    </div>
  );
}
