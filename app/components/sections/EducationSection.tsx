import { SectionHeading } from '../ui/SectionHeading';

const education = [
  {
    title: 'S.Kom., Computer Software Engineering',
    place: 'Tanjungpura University',
    period: '2016 – 2022',
  },
  {
    title: 'Bootcamp, Frontend Web Design and Development',
    place: 'Catamyst x Codepolitan',
    period: 'Aug 2022 – Oct 2022',
  },
];

export function EducationSection() {
  return (
    <section aria-labelledby="education">
      <SectionHeading id="education" title="Education and certifications" kana="学歴" />
      <ul className="border-t-[3.2px] border-ink">
        {education.map((item) => (
          <li
            key={item.title}
            className="grid gap-x-10 gap-y-1 md:grid-cols-[210px_1fr] py-4 md:py-5 border-b-[1.5px] border-line"
          >
            <p className="font-black">{item.period}</p>
            <div>
              <h3 className="font-black">{item.title}</h3>
              <p className="text-mute">{item.place}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
