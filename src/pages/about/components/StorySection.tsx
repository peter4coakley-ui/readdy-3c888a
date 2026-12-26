import { useReveal } from '@/hooks/useReveal';

export default function StorySection() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-20 md:py-28 bg-background-50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Image stack */}
        <div
          className={`lg:col-span-6 grid grid-cols-12 gap-4 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
          }`}
        >
          <div
            className="col-span-8 aspect-[4/5] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://readdy.ai/api/search-image?query=Professional%20mobile%20car%20detailer%20applying%20ceramic%20coating%20with%20applicator%20pad%20to%20glossy%20black%20luxury%20car%20hood%20under%20bright%20outdoor%20Hawaii%20sunlight%20commercial%20automotive%20detailing%20photography%20refined%20minimal%20aesthetic%20crisp%20dark%20moody%20teal%20orange%20tones&width=700&height=900&seq=ab-pmd-story-1-rebrand&orientation=portrait')",
            }}
          />
          <div className="col-span-4 flex flex-col gap-4">
            <div
              className="flex-1 bg-cover bg-center min-h-[200px]"
              style={{
                backgroundImage:
                  "url('https://readdy.ai/api/search-image?query=Close%20up%20macro%20shot%20of%20yellow%20buffer%20polisher%20disc%20spinning%20on%20glossy%20white%20car%20panel%20with%20soft%20foam%20edges%20in%20bright%20outdoor%20Hawaii%20light%20commercial%20automotive%20photography%20crisp%20refined%20minimal%20aesthetic%20dark%20moody%20teal%20orange%20tones&width=400&height=400&seq=ab-pmd-story-2-rebrand&orientation=squarish')",
              }}
            />
            <div className="flex-1 bg-primary-500 flex flex-col items-center justify-center text-background-950 p-6 text-center min-h-[200px]">
              <span className="font-oswald font-bold text-5xl md:text-6xl tracking-tight">03</span>
              <span className="mt-3 font-oswald text-[11px] tracking-[0.3em] uppercase text-background-950/80">
                Years of Craft
              </span>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div
          className={`lg:col-span-6 transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="text-primary-500 font-oswald text-[11px] tracking-[0.35em] uppercase">
            Our Story
          </span>
          <h2 className="mt-3 font-oswald font-bold text-3xl md:text-5xl text-foreground-900 tracking-[0.03em] uppercase leading-[1.05]">
            Born on O&apos;ahu,
            <br />
            Built for O&apos;ahu
          </h2>

          <div className="mt-8 space-y-5 text-[14.5px] leading-[1.85] text-foreground-600 max-w-xl">
            <p>
              Pacific Mobile Detailing started with a single van, a portable water tank, and a belief
              that O&apos;ahu drivers deserved better than gas-station washes and parking-lot
              vacuum stations. Three years later, that belief has not changed — our fleet has.
            </p>
            <p>
              We know Hawaii&apos;s climate like the back of our hands. The salt air that eats
              paint. The UV that fades trim. The red dirt that stains carpets. Every product we use
              and every technique we apply is chosen specifically for island conditions.
            </p>
            <p>
              We work with JDM collectors in Kakaako, daily commuters in Mililani, truck owners
              on the North Shore, and SUV families in Hawaii Kai. Every car gets the same quiet,
              focused attention — because every car deserves to look its best on these beautiful roads.
            </p>
          </div>

          {/* Signature line */}
          <div className="mt-10 flex items-center gap-5">
            <span className="font-marker text-2xl text-primary-500">Pacific Mobile Detailing</span>
            <span className="h-px flex-1 max-w-[120px] bg-background-200" />
            <span className="font-oswald text-[10px] tracking-[0.35em] uppercase text-foreground-500">
              Founder
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}