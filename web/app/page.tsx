import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { UtilityBar, SiteHeader, MenuBar, SiteFooter } from '@/components/site-chrome';

const steps = [
  {
    num: '1',
    title: 'Register and fill your profile',
    desc: 'Sign in with Google. Enter your designation, subject, organisation, current district and the district you want.',
  },
  {
    num: '2',
    title: 'See your matches',
    desc: 'Employees who want your district and are posted in the district you want will appear on your dashboard.',
  },
  {
    num: '3',
    title: 'Connect and apply together',
    desc: "Send a connection request. Once accepted, exchange mobile numbers and apply for mutual transfer through your department's official process.",
  },
];

const faqs = [
  {
    q: 'Who can register on Seva Parivartan?',
    a: 'Government school teachers — PGT, TGT, PRT and Lecturers — from KVS, NVS, state government, Sainik and Railway schools, who are seeking a mutual transfer between districts of Uttar Pradesh.',
  },
  {
    q: 'How does matching work?',
    a: 'You are matched with employees posted in your desired district who want to come to your current district, provided the designation, subject and organisation are the same. Subject is not required for PRT primary teachers.',
  },
  {
    q: 'Is my mobile number visible to everyone?',
    a: 'No. Your mobile number is shown only to a matched employee after both of you accept the connection request.',
  },
  {
    q: 'Does this website approve my transfer?',
    a: 'No. Seva Parivartan only helps you find a mutual transfer partner. The actual transfer is applied for and approved through your department as per its rules.',
  },
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-heading text-[23px] font-bold text-navy-dark border-b-2 border-saffron inline-block pb-1 mb-5">
      {children}
    </h2>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-foreground flex flex-col">
      <UtilityBar />
      <SiteHeader
        actions={
          <>
            <Link href="/login">
              <Button variant="outline" className="h-10 px-5 border-navy text-navy">
                Sign in
              </Button>
            </Link>
            <Link href="/register">
              <Button className="h-10 px-5">Register</Button>
            </Link>
          </>
        }
      />
      <MenuBar active="Home" />

      {/* Hero */}
      <section className="bg-cream border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-11 grid lg:grid-cols-[1.25fr_1fr] gap-11 items-start">
          <div>
            <h1 className="font-heading text-[30px] sm:text-[34px] font-bold leading-snug text-navy-dark mb-3.5">
              Find a teacher who wants to swap districts with you.
            </h1>
            <p className="text-[16.5px] text-[#3d3d3d] max-w-xl mb-6">
              If you are posted away from home and want a mutual transfer,
              register here. We will show you employees of the same
              designation, subject and organisation who want to come to your
              district — and whose district you want to go to.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link href="/register">
                <Button className="h-11 px-7 text-[15px]">Register free</Button>
              </Link>
              <Link href="#how-it-works">
                <Button
                  variant="outline"
                  className="h-11 px-6 text-[15px] border-navy text-navy bg-white"
                >
                  How it works
                </Button>
              </Link>
            </div>
            <p className="text-[13px] text-muted-foreground mt-3.5">
              Free for all government employees. Your mobile number is shared
              only after both sides accept.
            </p>
          </div>

          <div className="bg-white border border-[#cfd6de] border-t-4 border-t-saffron px-5 py-[18px]">
            <h2 className="text-[15px] font-semibold uppercase tracking-wide text-navy mb-2">
              How a mutual swap looks
            </h2>
            <div className="flex justify-between gap-3 py-2.5 border-b border-dashed border-border text-[14.5px]">
              <div>
                <b>Ramesh Kumar</b>
                <div className="text-[13px] text-muted-foreground">PGT Physics · KVS</div>
              </div>
              <div className="text-right">
                Posted in <b>Lucknow</b>
                <div className="text-[13px] text-muted-foreground">wants Kanpur</div>
              </div>
            </div>
            <div className="text-center text-saffron text-lg py-0.5" aria-hidden="true">
              ⇅
            </div>
            <div className="flex justify-between gap-3 py-2.5 text-[14.5px]">
              <div>
                <b>Sunita Devi</b>
                <div className="text-[13px] text-muted-foreground">PGT Physics · KVS</div>
              </div>
              <div className="text-right">
                Posted in <b>Kanpur</b>
                <div className="text-[13px] text-muted-foreground">wants Lucknow</div>
              </div>
            </div>
            <p className="text-[12.5px] text-muted-foreground mt-2.5">
              Same post, same subject, same organisation — both can apply for
              mutual transfer together.
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-9">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-border mb-11">
            {[
              { value: '75', label: 'UP districts covered' },
              { value: '4', label: 'Post types (PGT/TGT/PRT/Lecturer)' },
              { value: '2-way', label: 'District matching' },
              { value: 'Free', label: 'No charges, ever' },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`text-center py-4 px-2 ${i < 3 ? 'sm:border-r border-border' : ''} ${
                  i % 2 === 0 ? 'border-r sm:border-r' : ''
                } ${i < 2 ? 'border-b sm:border-b-0 border-border' : ''}`}
              >
                <b className="block text-[21px] text-navy">{s.value}</b>
                <span className="text-[12.5px] text-muted-foreground">{s.label}</span>
              </div>
            ))}
          </div>

          {/* How it works */}
          <section id="how-it-works" className="mb-11 scroll-mt-6">
            <SectionHeading>How it works</SectionHeading>
            <div>
              {steps.map((s) => (
                <div
                  key={s.num}
                  className="grid grid-cols-[44px_1fr] gap-4 py-4 border-b border-[#e6e6e6]"
                >
                  <span className="w-[34px] h-[34px] rounded-full border-2 border-navy text-navy font-bold flex items-center justify-center">
                    {s.num}
                  </span>
                  <div>
                    <h3 className="text-[16.5px] font-semibold mb-0.5">{s.title}</h3>
                    <p className="text-[#444] max-w-2xl">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Who can use / Please note */}
          <section id="who-can-use" className="grid md:grid-cols-2 gap-9 mb-11 scroll-mt-6">
            <div>
              <SectionHeading>Who can use this</SectionHeading>
              <ul className="space-y-1">
                {[
                  'Teachers of KVS, NVS, state government, Sainik and Railway schools',
                  'PGT, TGT, PRT and Lecturer posts',
                  'Employees seeking transfer within Uttar Pradesh districts',
                ].map((item) => (
                  <li key={item} className="relative pl-6 py-1.5 text-[#333]">
                    <span className="absolute left-0 text-[#1e7a46] font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading>Please note</SectionHeading>
              <ul className="space-y-1">
                {[
                  'Matching is only between the same designation, subject and organisation',
                  'Your mobile number stays hidden until a connection is accepted',
                  'Final transfer approval rests with your department',
                ].map((item) => (
                  <li key={item} className="relative pl-6 py-1.5 text-[#333]">
                    <span className="absolute left-0 text-[#1e7a46] font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="mb-11 scroll-mt-6">
            <SectionHeading>Frequently asked questions</SectionHeading>
            <div>
              {faqs.map((f) => (
                <div key={f.q} className="py-3.5 border-b border-[#e6e6e6]">
                  <h3 className="font-semibold text-[15.5px] mb-1">{f.q}</h3>
                  <p className="text-[#444] max-w-3xl">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-[#fdf6ec] border border-[#ecd9b8] border-l-[5px] border-l-saffron px-5 py-4 text-sm text-[#4a3b22]">
            <b className="text-[#7a4d12]">Disclaimer:</b> Seva Parivartan is an
            independent platform that only helps employees find each other. It
            is not an official government website, and it does not process or
            approve transfers. Please apply through your department&apos;s
            official channels.
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
