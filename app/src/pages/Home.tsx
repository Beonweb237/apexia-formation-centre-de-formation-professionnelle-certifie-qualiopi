import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import CountUp from 'react-countup';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import { ArrowRight, Clock, Users, Award, CheckCircle, ChevronDown } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { trainings, domains } from '@/lib/trainingData';
import { useScrollReveal } from '@/hooks/useScrollReveal';

/* ------------------------------------------------------------------ */
/*  Hero Section                                                       */
/* ------------------------------------------------------------------ */
function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{
          backgroundImage: 'url(/hero-bg.jpg)',
          opacity: loaded ? 1 : 0,
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-800"
        style={{
          background:
            'linear-gradient(180deg, rgba(20, 41, 120, 0.75) 0%, rgba(17, 58, 130, 0.65) 50%, rgba(20, 20, 20, 0.85) 100%)',
          opacity: loaded ? 1 : 0,
        }}
      />

      {/* Content */}
      <div className="relative z-10 apex-container text-center pt-16 pb-24">
        <div className="max-w-[900px] mx-auto">
          {/* Label */}
          <p
            className={`font-poppins font-medium text-[12px] uppercase tracking-[0.15em] mb-6 transition-all duration-600 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ color: '#FF9900', transitionDelay: '0.5s' }}
          >
            Centre de Formation Professionnelle &mdash; Certifi\u00e9 Qualiopi
          </p>

          {/* Headline */}
          <h1
            className={`font-montserrat font-extrabold text-white leading-[1.05] tracking-[-1.5px] mb-6 transition-all duration-800 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{
              fontSize: 'clamp(42px, 6vw, 72px)',
              transitionDelay: '0.7s',
            }}
          >
            Repensez votre avenir professionnel
          </h1>

          {/* Subheadline */}
          <p
            className={`font-poppins font-normal text-white/85 text-[clamp(16px,2vw,20px)] leading-relaxed max-w-[640px] mx-auto mb-10 transition-all duration-600 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '1.2s' }}
          >
            Des formations certifiantes en Management, Digital, Langues et
            Bureautique. \u00c9ligibles CPF, financ\u00e9es par votre OPCO ou P\u00f4le
            Emploi.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-600 ${
              loaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'
            }`}
            style={{ transitionDelay: '1.5s' }}
          >
            <Link to="/formations" className="apex-btn-cta px-8 py-4 text-[16px]">
              D\u00e9couvrir nos formations
            </Link>
            <Link to="/financement" className="apex-btn-ghost px-8 py-4 text-[16px]">
              V\u00e9rifier mon \u00e9ligibilit\u00e9 CPF
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Trust Bar */}
          <div
            className={`flex flex-wrap items-center justify-center gap-8 transition-all duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '1.8s' }}
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/30">
              <Award size={14} className="text-[#FF9900]" />
              <span className="font-poppins font-medium text-[12px] text-white">
                Qualiopi
              </span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/30">
              <span className="font-poppins font-medium text-[12px] text-white">
                Mon Compte Formation
              </span>
            </div>
            <span className="font-poppins font-normal text-[14px] text-white/70">
              + de 5 000 apprenants form\u00e9s
            </span>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '2.2s' }}
      >
        <span className="font-poppins font-light text-[12px] text-white/50 uppercase tracking-[0.1em]">
          D\u00e9couvrir
        </span>
        <ChevronDown size={20} className="text-white/50 animate-bounce-down" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Training Card                                                      */
/* ------------------------------------------------------------------ */
function TrainingCard({ training }: { training: (typeof trainings)[0] }) {
  return (
    <div className="apex-card group overflow-hidden">
      {/* Image */}
      <div className="relative h-[200px] overflow-hidden">
        <img
          src={training.image}
          alt={training.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="apex-badge-cpf absolute top-3 right-3">
          \u00c9ligible CPF
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <span className="apex-badge-domain">{training.domain}</span>
        <h3 className="font-montserrat font-semibold text-[18px] text-[#142978] mt-3 leading-snug">
          {training.title}
        </h3>
        <div className="flex flex-wrap items-center gap-4 mt-3">
          <span className="flex items-center gap-1 font-poppins text-[13px] text-[#545454]">
            <Clock size={14} />
            {training.duration}
          </span>
          <span className="font-poppins text-[13px] text-[#545454]">
            {training.modality}
          </span>
          <span className="apex-badge-level">{training.level}</span>
        </div>
        <p className="font-poppins text-[14px] text-[#545454] leading-relaxed mt-3 line-clamp-2">
          {training.description}
        </p>
        <div className="mt-4 pt-4 border-t border-[#F3F3F3] flex items-center justify-between">
          <div>
            <span className="font-poppins text-[12px] text-[#545454]">
              D\u00e9bouch\u00e9s : {training.outcomes.join(', ')}
            </span>
          </div>
          <Link
            to={`/formations/${training.slug}`}
            className="font-poppins font-medium text-[13px] text-[#FF9900] hover:underline shrink-0"
          >
            En savoir plus &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Nos Formations Section                                             */
/* ------------------------------------------------------------------ */
function NosFormations() {
  const [activeDomain, setActiveDomain] = useState('Toutes');
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.1 });

  const filtered =
    activeDomain === 'Toutes'
      ? trainings
      : trainings.filter((t) => t.domain === activeDomain);

  return (
    <section ref={ref} className="bg-white py-20 lg:py-[100px]">
      <div className="apex-container">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="apex-label text-[#FF9900] mb-3">
            Nos domaines de formation
          </p>
          <h2 className="apex-h2 text-[#142978] mb-3">
            Des comp\u00e9tences pour votre avenir
          </h2>
          <p className="font-poppins text-[16px] text-[#545454] max-w-[640px] mx-auto">
            Formations courtes certifiantes, en pr\u00e9sentiel ou \u00e0 distance,
            financ\u00e9es par le CPF
          </p>
        </div>

        {/* Filter Tabs */}
        <div
          className={`flex flex-wrap items-center justify-center gap-3 mb-12 transition-all duration-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.2s' }}
        >
          {domains.map((d) => (
            <button
              key={d}
              onClick={() => setActiveDomain(d)}
              className={`px-5 py-2 rounded-full font-poppins text-[14px] transition-all duration-200 ${
                activeDomain === d
                  ? 'bg-[#142978] text-white font-medium'
                  : 'bg-[#F3F3F3] text-[#545454] font-normal hover:bg-[#E8E8E8]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((training, i) => (
            <div
              key={training.id}
              className={`transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${0.1 * (i + 1)}s`,
              }}
            >
              <TrainingCard training={training} />
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-10">
          <Link
            to="/formations"
            className="apex-btn-secondary inline-flex"
          >
            Voir toutes nos formations
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  KPI / Indicateurs Section                                          */
/* ------------------------------------------------------------------ */
function DonutChart({ percentage, isVisible }: { percentage: number; isVisible: boolean }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (percentage / 100) * circumference;

  return (
    <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto">
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="8"
      />
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="#FF9900"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={isVisible ? targetOffset : circumference}
        style={{
          transition: 'stroke-dashoffset 2s ease-out',
          transform: 'rotate(-90deg)',
          transformOrigin: 'center',
        }}
      />
    </svg>
  );
}

const kpis = [
  {
    value: 92,
    suffix: '%',
    label: 'Taux de satisfaction',
    description: 'Bas\u00e9 sur 1 200 \u00e9valuations apprenants',
    isPercentage: true,
  },
  {
    value: 87,
    suffix: '%',
    label: 'Taux de r\u00e9ussite aux certifications',
    description: 'Toutes formations confondues',
    isPercentage: true,
  },
  {
    value: 5000,
    suffix: '+',
    label: 'Apprenants form\u00e9s depuis 2018',
    description: 'dont 3 200 en ligne',
    isPercentage: false,
  },
  {
    value: 78,
    suffix: '%',
    label: "Taux d'insertion professionnelle",
    description: '\u00e0 6 mois apr\u00e8s la formation',
    isPercentage: true,
  },
];

function IndicateursSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="py-20 lg:py-[100px]"
      style={{ background: 'linear-gradient(180deg, #142978 0%, #113A82 100%)' }}
    >
      <div className="apex-container">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="apex-label text-[#FF9900] mb-3">
            Nos chiffres cl\u00e9s
          </p>
          <h2 className="apex-h2 text-white mb-3">
            Des r\u00e9sultats qui parlent d&apos;eux-m\u00eames
          </h2>
          <p className="font-poppins text-[14px] text-white/60">
            Indicateurs certifi\u00e9s &mdash; Ann\u00e9e 2024
          </p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {kpis.map((kpi, i) => (
            <div
              key={kpi.label}
              className={`text-center transition-all duration-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${0.15 * (i + 1)}s` }}
            >
              <DonutChart
                percentage={kpi.isPercentage ? kpi.value : 100}
                isVisible={isVisible}
              />
              <div className="mt-4">
                <span className="font-montserrat font-extrabold text-white" style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}>
                  {isVisible ? (
                    <CountUp
                      end={kpi.value}
                      duration={2}
                      delay={0.5 + i * 0.15}
                      separator=" "
                    />
                  ) : (
                    '0'
                  )}
                </span>
                <span className="font-montserrat font-extrabold text-white" style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}>
                  {kpi.suffix}
                </span>
              </div>
              <p className="font-poppins font-medium text-[16px] text-white/85 mt-2">
                {kpi.label}
              </p>
              <p className="font-poppins font-light text-[13px] text-white/50 mt-1">
                {kpi.description}
              </p>
            </div>
          ))}
        </div>

        {/* Qualiopi Banner */}
        <div
          className={`mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 rounded-xl px-10 py-6 transition-all duration-600 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{
            background: 'rgba(255,255,255,0.08)',
            transitionDelay: '1s',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#142978] border-2 border-white/40 flex items-center justify-center">
              <Award size={18} className="text-white" />
            </div>
            <span className="font-poppins text-[14px] text-white/80">
              Certifi\u00e9 Qualiopi &mdash; Certification qualit\u00e9 au
              r\u00e9f\u00e9rentiel national
            </span>
          </div>
          <span className="font-poppins font-light text-[12px] text-white/50">
            Notre NDA : 11 77 88 123 45
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Testimonials Section                                               */
/* ------------------------------------------------------------------ */
const testimonials = [
  {
    name: 'Marie L.',
    quote:
      'Apr\u00e8s 8 ans dans l\u2019administration, j\u2019ai voulu me r\u00e9orienter. La formation D\u00e9veloppeur Web d\u2019Apexia m\u2019a donn\u00e9 les comp\u00e9tences et la confiance n\u00e9cessaires. En 4 mois, j\u2019ai d\u00e9croch\u00e9 un CDI chez une startup tech.',
    before: 'Assistante administrative',
    after: 'D\u00e9veloppeuse Frontend',
    training: 'D\u00e9veloppeur Web Full-Stack',
    photo: '/testimonial-1.jpg',
  },
  {
    name: 'Karim B.',
    quote:
      "La formation Management d\u2019\u00e9quipe a transform\u00e9 ma fa\u00e7on de manager. L\u2019approche pratique avec des projets r\u00e9els m\u2019a permis d\u2019appliquer imm\u00e9diatement ce que j\u2019apprenais. J\u2019ai \u00e9t\u00e9 promu Responsable d\u2019\u00e9quipe 3 mois apr\u00e8s.",
    before: 'Op\u00e9rateur',
    after: "Responsable d\u2019\u00e9quipe",
    training: "Manager une \u00e9quipe op\u00e9rationnelle",
    photo: '/testimonial-2.jpg',
  },
  {
    name: 'Sophie T.',
    quote:
      "Je voulais am\u00e9liorer mon anglais professionnel pour \u00e9voluer vers un poste international. Apexia a su adapter le rythme \u00e0 mon emploi du temps de cadre. Aujourd\u2019hui, je travaille en anglais au quotidien.",
    before: 'Charg\u00e9e de projets',
    after: 'Project Manager International',
    training: 'Anglais Professionnel &mdash; Niveau B2',
    photo: '/testimonial-3.jpg',
  },
];

function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.15 });

  return (
    <section ref={ref} className="bg-white py-20 lg:py-[100px]">
      <div className="apex-container">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="apex-label text-[#FF9900] mb-3">
            Ils nous font confiance
          </p>
          <h2 className="apex-h2 text-[#142978] mb-3">
            Leurs parcours, notre fiert\u00e9
          </h2>
          <p className="font-poppins text-[16px] text-[#545454] max-w-[700px] mx-auto">
            D\u00e9couvrez les t\u00e9moignages de nos apprenants et leur trajectoire
            professionnelle
          </p>
        </div>

        {/* Carousel */}
        <div
          className={`transition-all duration-800 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-16'
          }`}
          style={{ transitionDelay: '0.3s' }}
        >
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={40}
            slidesPerView={1}
            pagination={{ clickable: true }}
            navigation
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            className="testimonial-swiper"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
                  {/* Image */}
                  <div className="relative shrink-0">
                    <div className="w-[280px] h-[280px] lg:w-[400px] lg:h-[400px] rounded-xl overflow-hidden shadow-card">
                      <img
                        src={t.photo}
                        alt={t.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div
                      className="absolute left-0 top-4 bottom-4 w-1 rounded-full"
                      style={{ background: '#FF9900' }}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 relative">
                    {/* Quote Icon */}
                    <span
                      className="absolute -top-4 left-0 font-montserrat font-extrabold text-[100px] lg:text-[120px] leading-none pointer-events-none select-none"
                      style={{ color: 'rgba(20, 41, 120, 0.06)' }}
                    >
                      &ldquo;
                    </span>

                    <p className="relative font-poppins text-[clamp(16px,2vw,20px)] text-[#303030] leading-[1.7] italic pt-8">
                      {t.quote}
                    </p>

                    <div className="mt-6">
                      <p className="font-montserrat font-semibold text-[18px] text-[#142978]">
                        {t.name}
                      </p>
                    </div>

                    <p className="font-poppins text-[14px] text-[#545454] mt-1">
                      Formation suivie :{' '}
                      <span className="text-[#FF9900]">{t.training}</span>
                    </p>

                    {/* Career Trajectory */}
                    <div className="flex flex-wrap items-center gap-4 mt-5">
                      <span className="px-4 py-1.5 rounded-full font-poppins font-medium text-[12px] bg-[#F3F3F3] text-[#545454]">
                        Avant : {t.before}
                      </span>
                      <ArrowRight size={20} className="text-[#FF9900]" />
                      <span className="px-4 py-1.5 rounded-full font-poppins font-semibold text-[12px] bg-[#E8F5E9] text-[#2E7D32]">
                        Apr\u00e8s : {t.after}
                      </span>
                    </div>

                    <Link
                      to="/resultats"
                      className="inline-block mt-5 font-poppins font-medium text-[13px] text-[#142978] hover:underline"
                    >
                      Lire son parcours complet &rarr;
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Partners Section                                                   */
/* ------------------------------------------------------------------ */
const partnerNames = [
  'GRDF', 'Orange', 'LCL', 'SNCF', 'AFDAS', 'EDF', 'TotalEnergies', 'Sodexo',
];

function PartnersSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.15 });

  return (
    <section ref={ref} className="bg-[#F3F3F3] py-16 lg:py-20">
      <div className="apex-container">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="apex-label text-[#FF9900] mb-3">
            Ils nous font confiance
          </p>
          <h2 className="apex-h2 text-[#142978]">
            Nos partenaires &amp; certifications
          </h2>
        </div>

        {/* Certification Row */}
        <div
          className={`flex flex-wrap items-center justify-center gap-8 lg:gap-12 mb-12 transition-all duration-600 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '0.2s' }}
        >
          <div className="flex items-center gap-3 px-5 py-3 bg-white rounded-lg shadow-card">
            <Award size={28} className="text-[#142978]" />
            <span className="font-montserrat font-bold text-[14px] text-[#142978]">
              Qualiopi
            </span>
          </div>
          <div className="flex items-center gap-3 px-5 py-3 bg-white rounded-lg shadow-card">
            <Users size={28} className="text-[#142978]" />
            <span className="font-montserrat font-bold text-[14px] text-[#142978]">
              Mon Compte Formation
            </span>
          </div>
          <span className="font-poppins text-[13px] text-[#545454]">
            Num\u00e9ro de D\u00e9claration d\u2019Activit\u00e9 : 11 77 88 123 45
          </span>
        </div>

        {/* Logo Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-10 mb-10">
          {partnerNames.map((name, i) => (
            <div
              key={name}
              className={`flex items-center justify-center w-[140px] h-[60px] bg-white rounded-lg shadow-sm transition-all duration-500 ${
                isVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                transitionDelay: `${0.3 + 0.06 * i}s`,
                filter: 'grayscale(100%)',
                opacity: isVisible ? 0.6 : 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.filter = 'grayscale(0%)';
                (e.currentTarget as HTMLElement).style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.filter = 'grayscale(100%)';
                (e.currentTarget as HTMLElement).style.opacity = '0.6';
              }}
            >
              <span className="font-montserrat font-bold text-[16px] text-[#545454]">
                {name}
              </span>
            </div>
          ))}
        </div>

        {/* Scrolling Marquee */}
        <div className="overflow-hidden">
          <div className="flex animate-marquee" style={{ width: 'max-content' }}>
            {[...partnerNames, ...partnerNames].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="flex items-center justify-center w-[140px] h-[50px] mx-5 bg-white rounded-lg shrink-0"
                style={{ filter: 'grayscale(100%)', opacity: 0.5 }}
              >
                <span className="font-montserrat font-bold text-[15px] text-[#545454]">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Method Section                                                     */
/* ------------------------------------------------------------------ */
const steps = [
  {
    number: '1',
    title: 'Diagnostic personnalis\u00e9',
    description:
      "Nous \u00e9valuons votre niveau et d\u00e9finissons ensemble vos objectifs professionnels pour cr\u00e9er un parcours sur mesure.",
  },
  {
    number: '2',
    title: 'Formation pratique & immersive',
    description:
      "Apprentissage par la pratique avec des projets r\u00e9els, encadr\u00e9 par des formateurs experts et passionn\u00e9s.",
  },
  {
    number: '3',
    title: 'Certification & insertion',
    description:
      "Passage de certification reconnue et accompagnement actif vers l\u2019emploi ou l\u2019\u00e9volution de carri\u00e8re.",
  },
];

function MethodSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 });

  return (
    <section ref={ref} className="bg-white py-20 lg:py-[100px]">
      <div className="apex-container">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="apex-label text-[#FF9900] mb-3">
            Notre m\u00e9thode d\u2019apprentissage
          </p>
          <h2 className="apex-h2 text-[#142978]">
            Apprendre en faisant, r\u00e9ussir en pratiquant
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div
            className="hidden lg:block absolute top-8 left-[16.66%] right-[16.66%] h-[3px] origin-left"
            style={{
              background: 'linear-gradient(90deg, #142978 0%, #FF9900 50%, #142978 100%)',
              transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 1.5s ease-out',
            }}
          />

          {/* Steps */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-0">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className="flex-1 flex flex-col items-center text-center px-0 lg:px-6"
              >
                {/* Number Circle */}
                <div
                  className={`w-16 h-16 rounded-full bg-[#142978] text-white flex items-center justify-center font-montserrat font-extrabold text-[24px] border-4 border-white shadow-step transition-transform duration-600 ${
                    isVisible ? 'scale-100' : 'scale-0'
                  }`}
                  style={{
                    transitionDelay: `${0.5 + 0.3 * i}s`,
                    transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                  }}
                >
                  {step.number}
                </div>

                {/* Text */}
                <div
                  className={`mt-6 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                  }`}
                  style={{ transitionDelay: `${0.7 + 0.3 * i}s` }}
                >
                  <h3 className="font-montserrat font-semibold text-[20px] text-[#142978]">
                    {step.title}
                  </h3>
                  <p className="font-poppins text-[15px] text-[#545454] leading-relaxed mt-3 max-w-[320px] mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CPF Funding Section                                                */
/* ------------------------------------------------------------------ */
function CPFFundingSection() {
  const [activeProfile, setActiveProfile] = useState(0);
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.2 });

  const profiles = [
    { label: 'Salari\u00e9', coverage: 100 },
    { label: "Demandeur d\u2019emploi", coverage: 100 },
    { label: 'Ind\u00e9pendant', coverage: 100 },
    { label: 'Entreprise', coverage: 100 },
  ];

  return (
    <section
      ref={ref}
      className="py-20 lg:py-[100px]"
      style={{ background: 'linear-gradient(135deg, #142978 0%, #113A82 100%)' }}
    >
      <div className="apex-container">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Column */}
          <div
            className={`flex-1 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="apex-label text-[#FF9900] mb-3">Financement</p>
            <h2 className="apex-h2 text-white mb-4">
              Votre formation \u00e0 0\u20ac avec votre CPF
            </h2>
            <p className="font-poppins text-[16px] text-white/80 leading-relaxed mb-8">
              Le Compte Personnel de Formation (CPF) vous permet de financer votre
              formation professionnelle. V\u00e9rifiez votre solde et \u00e9ligibilit\u00e9
              en quelques clics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="https://www.moncompteformation.gouv.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="apex-btn-cta inline-flex"
              >
                V\u00e9rifier mon solde CPF
                <ArrowRight size={18} />
              </a>
              <Link to="/financement" className="apex-btn-ghost inline-flex">
                En savoir plus sur le financement
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/30">
                <Users size={16} className="text-white" />
                <span className="font-poppins font-medium text-[12px] text-white">
                  Mon Compte Formation
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/30">
                <Award size={16} className="text-[#FF9900]" />
                <span className="font-poppins font-medium text-[12px] text-white">
                  Qualiopi
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Simulator */}
          <div
            className={`flex-1 w-full transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <div
              className="rounded-2xl p-8"
              style={{ background: 'rgba(255,255,255,0.06)' }}
            >
              <h3 className="font-montserrat font-semibold text-[18px] text-white mb-6">
                Simulateur de financement
              </h3>

              {/* Profile Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
                {profiles.map((p, i) => (
                  <button
                    key={p.label}
                    onClick={() => setActiveProfile(i)}
                    className={`py-2.5 px-2 rounded-lg font-poppins font-medium text-[13px] text-center transition-all duration-200 ${
                      activeProfile === i
                        ? 'bg-[#FF9900] text-white'
                        : 'bg-transparent text-white/70 border border-white/30 hover:border-white/60'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Amount Display */}
              <div className="text-center mb-6">
                <p className="font-poppins text-[14px] text-white/70 mb-2">
                  Votre formation est financ\u00e9e \u00e0
                </p>
                <p
                  className="font-montserrat font-extrabold text-[48px]"
                  style={{ color: '#FF9900' }}
                >
                  {isVisible ? (
                    <CountUp end={profiles[activeProfile].coverage} duration={1.5} delay={0.8} suffix="%" />
                  ) : (
                    '0%'
                  )}
                </p>
              </div>

              {/* Breakdown */}
              <div className="space-y-3">
                {[
                  'CPF : prise en charge compl\u00e8te',
                  'Reste \u00e0 charge : 0\u20ac',
                  'Certification incluse',
                ].map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-center gap-3 transition-all duration-500 ${
                      isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                    }`}
                    style={{
                      transitionDelay: `${1.2 + 0.15 * i}s`,
                      transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  >
                    <CheckCircle size={18} className="text-[#2E7D32] shrink-0" />
                    <span className="font-poppins text-[14px] text-white/80">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <p className="font-poppins font-light text-[11px] text-white/40 mt-6">
                *Sous r\u00e9serve d\u2019\u00e9ligibilit\u00e9. Simulations indicatives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA Final Section                                                  */
/* ------------------------------------------------------------------ */
function CTAFinalSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({ threshold: 0.3 });

  return (
    <section ref={ref} className="bg-[#FDF5D5] py-16 lg:py-20">
      <div className="apex-container">
        <div className="max-w-[800px] mx-auto text-center">
          <h2
            className={`apex-h2 text-[#142978] mb-4 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            Pr\u00eat \u00e0 transformer votre carri\u00e8re ?
          </h2>

          <p
            className={`font-poppins text-[16px] text-[#545454] leading-relaxed max-w-[600px] mx-auto mb-8 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            Rejoignez +5 000 apprenants qui ont d\u00e9j\u00e0 fait confiance \u00e0
            Apexia Formation. Notre \u00e9quipe vous accompagne de A \u00e0 Z.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'
            }`}
            style={{ transitionDelay: '0.5s' }}
          >
            <Link to="/formations" className="apex-btn-primary inline-flex px-8 py-4">
              Consulter nos formations
            </Link>
            <Link to="/contact" className="apex-btn-secondary inline-flex px-8 py-4">
              Nous contacter
            </Link>
          </div>

          <p
            className={`font-poppins text-[13px] text-[#545454] transition-all duration-500 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transitionDelay: '0.7s' }}
          >
            R\u00e9ponse sous 24h &bull; Financement CPF possible &bull; Certifi\u00e9
            Qualiopi
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Home Page                                                          */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <div>
      <HeroSection />
      <NosFormations />
      <IndicateursSection />
      <TestimonialsSection />
      <PartnersSection />
      <MethodSection />
      <CPFFundingSection />
      <CTAFinalSection />
    </div>
  );
}
