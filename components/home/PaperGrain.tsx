import s from './grain.module.css';

/** Subtle paper grain over the whole page (3.5% multiply light / 2% screen dark). Decorative. */
export function PaperGrain() {
  return <div aria-hidden="true" className={s.grain} />;
}
