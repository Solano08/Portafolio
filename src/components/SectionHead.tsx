import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

type SectionHeadProps = {
  index?: string;
  label?: string;
  title: string;
  lead?: string;
};

export function SectionHead({ index, label, title, lead }: SectionHeadProps) {
  return (
    <header className="section-head">
      <Reveal className="section-head__top">
        {label && (
          <span className="label">
            [ {index ? `${index} — ` : ""}
            {label} ]
          </span>
        )}
      </Reveal>
      <div className="section-head__body">
        <SplitText as="h2" className="h-lg section-head__title" text={title} />
        {lead && (
          <Reveal as="p" className="lead" delay={0.15}>
            {lead}
          </Reveal>
        )}
      </div>
    </header>
  );
}
