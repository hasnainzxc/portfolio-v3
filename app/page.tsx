import {
  ExperienceList,
  Hero,
  LatestWriting,
  Marginalia,
  NowBlock,
  SelectedWork,
  StackTicker,
  Stats,
} from '@/components/home';
import { experience } from '@/content/experience';
import { JsonLd, personJsonLd } from '@/lib/jsonld';

export default function HomePage() {
  const firstYear = experience.reduce((y, e) => Math.min(y, Number(e.start.slice(0, 4))), 9999);
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <StackTicker />
      <Stats />
      <Marginalia note="fig. 1 — selected work">
        <SelectedWork />
      </Marginalia>
      <Marginalia note={experience.length ? `fig. 2 — est. ${firstYear}` : 'fig. 2 — experience'}>
        <ExperienceList />
      </Marginalia>
      <Marginalia note="fig. 3 — now">
        <NowBlock />
      </Marginalia>
      <Marginalia note="fig. 4 — writing">
        <LatestWriting />
      </Marginalia>
    </>
  );
}
