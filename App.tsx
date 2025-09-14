import React, { useState, useEffect, useRef } from 'react';

// --- CUSTOM HOOK for detecting when an element is in view ---
const useInView = (options: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (ref.current) {
            observer.unobserve(ref.current);
        }
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options]);

  return [ref, isInView];
};


// --- ANIMATION COMPONENTS ---

const AnimatedSection: React.FC<{children: React.ReactNode; className?: string}> = ({ children, className = '' }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`${className} transition-all duration-1000 ease-out ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      {children}
    </div>
  );
};

const AnimatedCounter: React.FC<{ endValue: number; duration?: number }> = ({ endValue, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [ref, isInView] = useInView({ threshold: 0.5 });
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * endValue));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    }
  }, [isInView, endValue, duration]);

  return <span ref={ref as React.RefObject<HTMLSpanElement>}>{count}</span>;
};


// --- SVG ICONS ---

const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);
const BrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.43 2.43h-.36a2.25 2.25 0 01-2.43-2.43v-.36a2.25 2.25 0 012.43-2.43L6.75 16.122a3 3 0 002.78 0M12 15.75a3 3 0 01-3-3V4.5a3 3 0 013-3h.75a3 3 0 013 3v.75a3 3 0 01-3 3v3a3 3 0 01-3 3M13.5 9h-3M16.47 16.122a3 3 0 015.78 1.128 2.25 2.25 0 002.43 2.43h.36a2.25 2.25 0 002.43-2.43v-.36a2.25 2.25 0 00-2.43-2.43L17.25 16.122a3 3 0 01-2.78 0" />
  </svg>
);
const ComplexityIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186L16.783 5.593m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.186 2.25 2.25 0 00-3.933 2.186z" />
  </svg>
);
const PortfolioIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 100 15 7.5 7.5 0 000-15z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" />
  </svg>
);
const QuoteIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M14.017 21v-7.391c0-2.908.942-5.09 2.825-6.522l.958 1.48c-1.283 1.045-1.925 2.512-1.925 4.4v7.033h-1.858zm-8.017 0v-7.391c0-2.908.942-5.09 2.825-6.522l.958 1.48c-1.283 1.045-1.925 2.512-1.925 4.4v7.033h-1.858z"/>
  </svg>
);
const ShieldIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286z" />
  </svg>
);
const StarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" clipRule="evenodd" />
    </svg>
);

// --- PROFILE PICTURE COMPONENTS ---

const ProfilePic1: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="50" cy="50" r="50" fill="#a7f3d0" />
    <path d="M50 60 C 40 75, 60 75, 50 60 Z" fill="#4ade80" />
    <circle cx="40" cy="45" r="5" fill="#14532d" />
    <circle cx="60" cy="45" r="5" fill="#14532d" />
    <path d="M45 55 Q 50 60, 55 55" stroke="#14532d" strokeWidth="2" fill="none" />
    <path d="M30 30 C 40 20, 60 20, 70 30" stroke="#166534" strokeWidth="3" fill="none" />
  </svg>
);
const ProfilePic2: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="50" cy="50" r="50" fill="#fecaca" />
    <path d="M50 65 C 40 80, 60 80, 50 65 Z" fill="#ef4444" />
    <circle cx="38" cy="48" r="6" fill="#7f1d1d" />
    <circle cx="62" cy="48" r="6" fill="#7f1d1d" />
    <path d="M42 60 Q 50 55, 58 60" stroke="#7f1d1d" strokeWidth="2" fill="none" />
    <path d="M35 35 C 40 25, 60 25, 65 35" stroke="#991b1b" strokeWidth="4" fill="none" />
  </svg>
);
const ProfilePic3: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="50" cy="50" r="50" fill="#bfdbfe" />
    <path d="M50 70 C 45 80, 55 80, 50 70 Z" fill="#3b82f6" />
    <circle cx="42" cy="50" r="4" fill="#1e3a8a" />
    <circle cx="58" cy="50" r="4" fill="#1e3a8a" />
    <rect x="40" y="60" width="20" height="3" fill="#1e3a8a" />
    <path d="M30 40 C 35 25, 65 25, 70 40" stroke="#1e40af" strokeWidth="3" fill="none" />
  </svg>
);
const ProfilePic4: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
    <circle cx="50" cy="50" r="50" fill="#fed7aa" />
    <path d="M50 68 C 42 82, 58 82, 50 68 Z" fill="#f97316" />
    <circle cx="40" cy="48" r="5" fill="#9a3412" />
    <circle cx="60" cy="48" r="5" fill="#9a3412" />
    <path d="M45 60 Q 50 65, 55 60" stroke="#9a3412" strokeWidth="2" fill="none" />
    <path d="M35 30 L 65 30" stroke="#9a3412" strokeWidth="4" fill="none" />
  </svg>
);


// --- CARD COMPONENTS ---

interface ProblemCardProps {
  IconComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

const ProblemCard: React.FC<ProblemCardProps> = ({ IconComponent, title, description }) => {
  return (
    <div className="bg-slate-800/20 border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-blue-500/10 hover:-translate-y-2 text-center h-full flex flex-col items-center">
      <div className="mb-4 text-blue-400">
        <IconComponent className="w-12 h-12" />
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300 text-lg leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <StarIcon
            key={index}
            className={`w-5 h-5 ${starValue <= rating ? 'text-yellow-400' : 'text-gray-600'}`}
          />
        );
      })}
    </div>
  );
};


interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  rating: number;
  ProfilePictureComponent: React.FC<React.SVGProps<SVGSVGElement>>;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, role, rating, ProfilePictureComponent }) => {
  return (
    <div className="bg-slate-800/20 border border-slate-700/50 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-blue-500/10 hover:-translate-y-2 h-full flex flex-col text-left">
      <div className="flex-grow">
        <QuoteIcon className="w-10 h-10 text-blue-500/50 mb-4" />
        <blockquote className="text-gray-200 text-lg md:text-xl italic leading-relaxed">
          "{quote}"
        </blockquote>
      </div>
      <div className="mt-6 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-slate-700/50 flex items-center justify-center overflow-hidden">
            <ProfilePictureComponent className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col gap-1">
            <p className="font-bold text-white tracking-wide">{author}</p>
            <p className="text-gray-400 text-sm">{role}</p>
            <StarRating rating={rating} />
        </div>
      </div>
    </div>
  );
};


// --- DATA CONSTANTS ---

interface Problem {
  title: string;
  description: string;
  IconComponent: React.FC<React.SVGProps<SVGSVGElement>>;
}

const PROBLEMS_WE_SOLVE_ITEMS: Problem[] = [
  {
    title: "Information Overload",
    description: "The crypto space is full of noise. We filter it for you, providing clear, concise, and relevant information.",
    IconComponent: BrainIcon,
  },
  {
    title: "Security Fears",
    description: "Worried about scams and hacks? We teach you best practices to keep your digital assets safe and secure.",
    IconComponent: ShieldIcon,
  },
  {
    title: "Complex Technology",
    description: "Blockchain, DeFi, NFTs... it can be overwhelming. We break down complex topics into easy-to-understand concepts.",
    IconComponent: ComplexityIcon,
  },
  {
    title: "Portfolio Tracking",
    description: "Learn how to monitor your assets effectively, understand your performance, and keep your portfolio organized.",
    IconComponent: PortfolioIcon,
  },
];

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  rating: number;
  ProfilePictureComponent: React.FC<React.SVGProps<SVGSVGElement>>;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote: "I went from knowing nothing about crypto to confidently managing my own wallet. The one-on-one sessions were a game-changer.",
    author: "Jessica M.",
    role: "New to Crypto",
    rating: 5,
    ProfilePictureComponent: ProfilePic1
  },
  {
    quote: "The focus on security was exactly what I needed. I finally feel in control of my assets instead of being anxious about them.",
    author: "David L.",
    role: "Experienced Trader",
    rating: 5,
    ProfilePictureComponent: ProfilePic2
  },
  {
    quote: "Demystifying DeFi opened up a new world of possibilities. I never thought I'd be able to use these platforms on my own.",
    author: "Sarah P.",
    role: "Tech Enthusiast",
    rating: 5,
    ProfilePictureComponent: ProfilePic3
  },
  {
      quote: "The best part was learning how to research projects myself. It's empowering to make informed decisions instead of following hype.",
      author: "Michael B.",
      role: "Long-term Investor",
      rating: 4,
      ProfilePictureComponent: ProfilePic4
  }
];

const WHY_WORK_WITH_US_POINTS: string[] = [
  "Personalized one-on-one sessions.",
  "Unbiased, education-first approach.",
  "Focus on security and best practices.",
  "Flexible learning at your own pace."
];


// --- MAIN APP COMPONENT ---

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0C1427] text-gray-100 font-sans antialiased relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-20%] w-96 h-96 bg-blue-900/40 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-96 h-96 bg-cyan-900/40 rounded-full blur-3xl opacity-50 animate-pulse animation-delay-4000"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        <main className="flex flex-col gap-16 md:gap-24">

          {/* Problems We Solve Section */}
          <AnimatedSection>
            <section className="text-center">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                Feeling Lost in the World of Crypto?
              </h2>
              <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12">
                You're not alone. We specialize in cutting through the noise and empowering you with clear, actionable knowledge.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                {PROBLEMS_WE_SOLVE_ITEMS.map((problem, index) => (
                  <ProblemCard 
                    key={index}
                    IconComponent={problem.IconComponent}
                    title={problem.title}
                    description={problem.description}
                  />
                ))}
              </div>
            </section>
          </AnimatedSection>
          
          {/* Why Work With Us Section */}
          <AnimatedSection>
            <section className="max-w-4xl mx-auto w-full text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                  Why Work With Us?
                </h2>
                <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
                  We believe in empowerment through education. Our tailored approach means we go at your pace, focusing on what matters most to you.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-left max-w-3xl mx-auto">
                  {WHY_WORK_WITH_US_POINTS.map((point, index) => (
                     <li key={index} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 mr-4 mt-1 text-green-400">
                           <CheckIcon className="w-6 h-6" />
                        </div>
                        <span className="text-gray-300 text-lg">{point}</span>
                     </li>
                  ))}
                </ul>
            </section>
          </AnimatedSection>

          {/* Testimonials Section */}
          <AnimatedSection>
            <section className="text-center">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-12">
                Trusted by <span className="text-cyan-400"><AnimatedCounter endValue={120} />+</span> Investors
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-7xl mx-auto">
                {TESTIMONIALS.map((testimonial, index) => (
                  <TestimonialCard
                    key={index}
                    quote={testimonial.quote}
                    author={testimonial.author}
                    role={testimonial.role}
                    rating={testimonial.rating}
                    ProfilePictureComponent={testimonial.ProfilePictureComponent}
                  />
                ))}
              </div>
            </section>
          </AnimatedSection>

        </main>
      </div>
    </div>
  );
};

export default App;