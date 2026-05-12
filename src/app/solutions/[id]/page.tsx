import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allSolutions } from '@/lib/data';
import Navbar from '@/components/alphatech/navbar';
import Footer from '@/components/alphatech/footer';
import AppointmentBooking from '@/components/alphatech/appointment-booking';
import { ChevronLeft, CheckCircle2, Info, ArrowRight } from 'lucide-react';

export default async function SolutionPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const solution = allSolutions.find(s => s.id === id);

  if (!solution) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-24">
          {/* Back button */}
          <Link 
            href="/#solutions" 
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-[#00ffa3] transition-colors mb-8 group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Solutions
          </Link>

          {/* Hero Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <div 
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border"
                style={{ backgroundColor: `${solution.color}10`, borderColor: `${solution.color}20`, color: solution.color }}
              >
                <solution.icon className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">{solution.title}</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                {solution.title}
                <br />
                <span className="text-white/40">Solutions & Services</span>
              </h1>
              <p className="text-lg text-white/60 leading-relaxed mb-8">
                {solution.longDesc}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="#book" 
                  className="px-8 py-4 bg-gradient-to-r from-[#00ffa3] to-[#00cc82] text-[#0a0a0f] font-bold rounded-xl hover:shadow-2xl hover:shadow-[#00ffa3]/30 transition-all"
                >
                  Book Appointment
                </Link>
                <Link 
                  href="/#contact" 
                  className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
                >
                  Request Quote
                </Link>
              </div>
            </div>

            <div className="relative aspect-square lg:aspect-video rounded-3xl overflow-hidden border border-white/10 group">
              <img 
                src={solution.image} 
                alt={solution.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-60" />
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Features & Specs */}
            <div className="lg:col-span-2 space-y-12">
              <section>
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#00ffa3]" />
                  Key Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {solution.features.map(feature => (
                    <div key={feature} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all">
                      <div className="w-8 h-8 rounded-lg bg-[#00ffa3]/10 flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-4 h-4 text-[#00ffa3]" />
                      </div>
                      <p className="text-white/80 font-medium">{feature}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                  <Info className="w-6 h-6 text-[#a855f7]" />
                  Technical Details
                </h2>
                <div className="space-y-3">
                  {solution.specs.map(spec => (
                    <div key={spec} className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/5">
                      <div className="w-2 h-2 rounded-full bg-[#a855f7]" />
                      <span className="text-white/60 text-sm">{spec}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Appointment Booking */}
            <div id="book" className="lg:sticky lg:top-24 h-fit">
              <AppointmentBooking solutionName={solution.title} />
              
              <div className="mt-8 p-6 rounded-2xl bg-[#a855f7]/5 border border-[#a855f7]/10">
                <h4 className="font-bold text-white mb-2">Need Immediate Help?</h4>
                <p className="text-xs text-white/40 mb-4 leading-relaxed">
                  Our technical support team is available 24/7 for urgent infrastructure and security issues.
                </p>
                <Link href="/#contact" className="text-xs font-bold text-[#a855f7] hover:underline flex items-center gap-1">
                  Contact Support <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
