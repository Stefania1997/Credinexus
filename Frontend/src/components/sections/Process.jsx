import Eyebrow from '../common/Eyebrow.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import ProcessStep from '../cards/ProcessStep.jsx';
import { PROCESS } from '../../content/index.js';

export default function Process() {
  const steps = PROCESS.steps;

  return (
    <section id="proceso" aria-labelledby="proceso-title" className="bg-warm">
      <div className="container-x py-16 md:py-20 lg:py-24">
        {/* Etiqueta y título centrados */}
        <div className="text-center">
          <Eyebrow centered>{PROCESS.eyebrow}</Eyebrow>
          <SectionTitle id="proceso-title" accent={PROCESS.titleAccent} className="mt-5">
            {PROCESS.title}
          </SectionTitle>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-10">
          {steps.map((step, i) => (
            <ProcessStep
              key={step.title}
              number={String(i + 1).padStart(2, '0')}
              title={step.title}
              text={step.text}
              isLast={i === steps.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}