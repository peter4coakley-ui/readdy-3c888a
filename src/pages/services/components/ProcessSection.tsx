import { useReveal } from '@/hooks/useReveal';

export default function ProcessSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  const steps = [
    {
      n: '01',
      title: 'Book Your Slot',
      desc: 'Choose your service and pick a time online. We confirm within the hour and send you a calendar invite with all the details.',
    },
    {
      n: '02',
      title: 'We Roll Up',
      desc: 'Our fully equipped mobile rig arrives at your location — driveway, office, or apartment garage. Water, power, and tools included.',
    },
    {
      n: '03',
      title: 'Detail by Hand',
      desc: 'Your dedicated detailer works start to finish. No rushed production lines. Every panel, vent, and seam gets individual attention.',
    },
    {
      n: '04',
      title: 'Walk-Around & Go',
      desc: 'We review the work together, explain what was done, and make sure you are thrilled before we pack up and roll out.',
    },
  ];

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`max-w-2xl mb-14 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            The Experience
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            How Mobile Detailing Works
          </h2>
          <p className="mt-5 text-[14px] leading-[1.8] text-foreground-600">
            We have streamlined the entire experience so you never have to leave your home or office.
            Four simple steps from booking to driving away in a car that looks and feels brand new.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className={`group relative bg-background-50 border border-background-200 p-8 md:p-10 transition-all duration-700 hover:border-primary-500/40 hover:-translate-y-1 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="absolute top-6 right-6 font-oswald font-bold text-[11px] tracking-[0.3em] text-foreground-400">
                {s.n}
              </span>
              <div
                className="font-oswald font-bold text-[60px] md:text-[80px] leading-none mb-6 tracking-wider"
                style={{
                  WebkitTextStroke: '1.5px #2AA8A8',
                  color: 'transparent',
                }}
              >
                {s.n}
              </div>
              <h3 className="font-oswald font-bold text-xl text-foreground-900 tracking-[0.05em] uppercase mb-3">
                {s.title}
              </h3>
              <p className="text-[13.5px] leading-[1.75] text-foreground-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}