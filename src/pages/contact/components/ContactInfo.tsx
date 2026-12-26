import { useReveal } from '@/hooks/useReveal';

const blocks = [
  {
    icon: 'ri-map-pin-2-line',
    label: 'Service Area',
    lines: ['Honolulu, HI 96815', 'Serving all of O\'ahu'],
  },
  {
    icon: 'ri-phone-line',
    label: 'Phone',
    lines: ['(657) 626-7552', 'Mon–Sat · 7am – 7pm'],
  },
  {
    icon: 'ri-mail-line',
    label: 'Email',
    lines: ['pacificmobiledetailer@gmail.com', 'pacificmobiledetailer@gmail.com'],
  },
  {
    icon: 'ri-time-line',
    label: 'Hours',
    lines: ['Mon – Sat · 8am– 6pm', 'Sunday · By appointment'],
  },
];

export default function ContactInfo() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
        Reach Out
      </span>
      <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
        Let&apos;s Talk
        <br />
        About Your Car
      </h2>
      <p className="mt-5 max-w-md text-[14px] leading-[1.85] text-foreground-600">
        Drop us a line below or text us directly. We are happy to walk through paint condition,
        service scope, and realistic timing — no obligation, no upsell, just aloha spirit.
      </p>

      <div className="mt-10 space-y-7">
        {blocks.map((b) => (
          <div key={b.label} className="flex items-start gap-5">
            <span className="shrink-0 w-12 h-12 bg-primary-100 text-primary-500 flex items-center justify-center">
              <i className={`${b.icon} text-xl w-6 h-6 flex items-center justify-center`}></i>
            </span>
            <div>
              <p className="font-oswald text-[11px] tracking-[0.3em] uppercase text-foreground-500 mb-2">
                {b.label}
              </p>
              {b.lines.map((l) => (
                <p key={l} className="text-[14px] text-foreground-900 leading-relaxed">
                  {l}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-background-200">
        <p className="font-oswald text-[11px] tracking-[0.3em] uppercase text-foreground-500 mb-4">
          Follow Along
        </p>
        <div className="flex items-center gap-3">
          {['ri-instagram-line', 'ri-facebook-fill', 'ri-tiktok-line', 'ri-youtube-line'].map((icon) => (
            <a
              key={icon}
              href="#"
              className="w-11 h-11 flex items-center justify-center border border-background-200 text-foreground-900 hover:bg-primary-500 hover:text-background-950 hover:border-primary-500 transition-colors duration-300 cursor-pointer"
            >
              <i className={`${icon} text-base w-5 h-5 flex items-center justify-center`}></i>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}