import { useReveal } from '@/hooks/useReveal';

const conditions = [
  {
    name: 'Light',
    desc: 'Normal dust, few crumbs, maintained car',
    upcharge: 'No Upcharge',
    color: 'secondary',
    icon: 'ri-emotion-happy-line',
  },
  {
    name: 'Moderate',
    desc: 'Visible dirt buildup, light stains, some sand',
    upcharge: '+$20 – $50',
    color: 'accent',
    icon: 'ri-emotion-normal-line',
  },
  {
    name: 'Heavy',
    desc: 'Deep stains, pet hair everywhere, sand packed in carpets, smell / spills',
    upcharge: '+$50 – $150',
    color: 'primary',
    icon: 'ri-emotion-unhappy-line',
  },
  {
    name: 'Extreme',
    desc: 'Vomit, mold, heavy odor, filthy work trucks',
    upcharge: '+$150+',
    color: 'foreground',
    icon: 'ri-emotion-sad-line',
  },
];

export default function ConditionPricingSection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  const colorMap: Record<string, { border: string; badgeBg: string; badgeText: string; iconColor: string }> = {
    secondary: {
      border: 'border-secondary-500/40',
      badgeBg: 'bg-secondary-500',
      badgeText: 'text-background-950',
      iconColor: 'text-secondary-500',
    },
    accent: {
      border: 'border-accent-500/40',
      badgeBg: 'bg-accent-500',
      badgeText: 'text-background-950',
      iconColor: 'text-accent-500',
    },
    primary: {
      border: 'border-primary-500/40',
      badgeBg: 'bg-primary-500',
      badgeText: 'text-background-950',
      iconColor: 'text-primary-500',
    },
    foreground: {
      border: 'border-foreground-700/40',
      badgeBg: 'bg-foreground-700',
      badgeText: 'text-background-50',
      iconColor: 'text-foreground-600',
    },
  };

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-background-950">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div
          className={`text-center max-w-2xl mx-auto mb-14 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-primary-400 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Fair & Transparent
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-100 tracking-[0.03em] uppercase leading-[1.05]">
            Condition-Based Pricing
          </h2>
          <p className="mt-5 text-[14px] leading-[1.8] text-foreground-400">
            Final price may vary based on vehicle size & condition. We assess every car honestly
            and quote upfront — no surprises, no hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {conditions.map((c, i) => {
            const colors = colorMap[c.color];
            return (
              <div
                key={c.name}
                className={`group relative bg-background-900 border ${colors.border} p-7 md:p-8 transition-all duration-700 hover:-translate-y-1 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-5">
                  <i className={`${c.icon} ${colors.iconColor} text-2xl w-7 h-7 flex items-center justify-center`}></i>
                  <span className={`font-oswald font-bold text-[11px] tracking-[0.25em] uppercase px-3 py-1.5 ${colors.badgeBg} ${colors.badgeText}`}>
                    {c.upcharge}
                  </span>
                </div>
                <h3 className="font-oswald font-bold text-xl text-foreground-100 tracking-[0.05em] uppercase mb-3">
                  {c.name}
                </h3>
                <p className="text-[13px] leading-[1.7] text-foreground-400">
                  {c.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}