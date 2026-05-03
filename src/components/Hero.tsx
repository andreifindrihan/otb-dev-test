import heroImg from '~/assets/hero.png'
import playIcon from '~/assets/play_icon.svg'
import underlineArt from '~/assets/underline_art.svg'
import { PageLayout } from '~/components/layout/PageLayout'

export function Hero() {
  return (
    <section
      className="hero-entrance relative z-10 flex flex-1 flex-col overflow-x-hidden bg-transparent text-brand-charcoal"
      aria-label="Hero"
    >
      <PageLayout>
        <div className="grid min-h-dvh grid-cols-1 gap-x-4 gap-y-10 pb-14 pt-8 sm:gap-y-12 sm:pt-10 sm:pb-16 lg:grid-cols-2 lg:items-stretch lg:gap-x-8 lg:gap-y-0 lg:pt-0 lg:pb-20">
          <div className="flex w-full max-w-xl flex-col items-center justify-center justify-self-center text-center lg:items-start lg:justify-self-start lg:text-left">
            <p className="animate-in fade-in slide-in-from-left-8 fill-mode-forwards font-sans text-[14px] font-bold uppercase text-brand-coral delay-0 duration-1000 ease-in-out lg:text-[20px]">
              Best Destinations around the world
            </p>
            <h1 className="animate-in fade-in slide-in-from-left-8 fill-mode-forwards font-heading mt-4 text-[45px] font-bold leading-[1.06] tracking-[-4px] text-brand-navy delay-150 duration-1000 ease-in-out lg:mt-6 lg:text-[84px] lg:leading-[89px]">
              Travel,{' '}
              <span className="relative isolate inline-block">
                <span className="relative z-[1]">enjoy</span>
                <span
                  className="hero-underline-wrap pointer-events-none absolute bottom-[0.06em] left-1/2 z-0 inline-block w-[142%] max-w-none -translate-x-[calc(50%-0.75rem)] translate-y-[-4px] overflow-hidden sm:w-[150%] sm:-translate-x-[calc(50%-1.5rem)] sm:translate-y-[-6px] lg:bottom-[0.04em] lg:w-[170%] lg:-translate-x-[calc(50%-3rem)] lg:translate-y-[-6px]"
                  aria-hidden
                >
                  <img
                    src={underlineArt}
                    alt=""
                    width={385}
                    height={12}
                    draggable={false}
                    className="h-auto w-full max-w-none"
                  />
                </span>
              </span>{' '}
              and live a new and full life
            </h1>
            <p className="animate-in fade-in slide-in-from-left-8 fill-mode-forwards mx-auto mt-6 max-w-[33rem] font-sans text-[16px] font-normal leading-[30px] tracking-normal text-brand-slate delay-300 duration-1000 ease-in-out lg:mt-8 lg:mx-0">
              Built Wicket longer admire do barton vanity itself do in it.
              Preferred to sportsmen it engrossed listening. Park gate sell
              they west hard for the.
            </p>
            <div className="animate-in fade-in slide-in-from-left-8 fill-mode-forwards mt-8 flex flex-wrap items-center justify-center gap-4 delay-450 duration-1000 ease-in-out sm:gap-5 lg:mt-10 lg:gap-[45px] lg:justify-start">
              <a
                href="#"
                className="font-ui inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-brand-cta-gold px-6 py-3.5 text-[18px] font-medium text-brand-white shadow-[0_8px_15px_2px_rgba(241,165,1,0.3)] transition-[transform,box-shadow,filter] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_4px_rgba(241,165,1,0.45)] hover:brightness-[1.06] active:translate-y-0 active:brightness-[0.98] active:shadow-[0_6px_12px_2px_rgba(241,165,1,0.28)]"
              >
                Find out More
              </a>
              <button
                type="button"
                className="group font-ui inline-flex cursor-pointer items-center gap-5 text-[17px] font-normal text-brand-muted transition-colors duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] hover:text-brand-charcoal"
              >
                <span
                  className="inline-flex size-[52px] shrink-0 items-center justify-center rounded-full bg-[#DF6951] drop-shadow-[0_15px_15px_rgba(223,105,81,0.5)] transition-[transform,filter] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:scale-105 group-hover:brightness-110 group-hover:drop-shadow-[0_20px_24px_rgba(223,105,81,0.55)]"
                  aria-hidden
                >
                  <img
                    src={playIcon}
                    alt=""
                    width={12}
                    height={13}
                    draggable={false}
                    className="ml-0.5 mt-0.5 h-[13px] w-3 translate-x-px"
                  />
                </span>
                Play Demo
              </button>
            </div>
          </div>
          <div className="flex min-h-0 flex-col items-center justify-center">
            <img
              src={heroImg}
              alt="Traveler with luggage ready for adventure"
              width={800}
              height={900}
              className="animate-in fade-in slide-in-from-right-8 fill-mode-forwards h-auto w-full max-w-md object-contain delay-300 duration-1000 ease-in-out sm:max-w-lg lg:max-w-none lg:delay-500"
              draggable={false}
            />
          </div>
        </div>
      </PageLayout>
    </section>
  )
}
