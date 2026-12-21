import { useState, FormEvent } from 'react';
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteContent';

export function HeroQuickForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!service) {
      setError('Please select a service needed.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setEmail('');
    setService('');
    setError('');
  };

  if (submitted) {
    return (
      <div className="bg-zinc-950/90 backdrop-blur-md border border-zinc-800 rounded-lg p-6 sm:p-7 text-white space-y-4 shadow-2xl">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-yellow-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-white">
              Estimate Request Received
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Thank you, {name}. Your request for{' '}
              <span className="font-semibold text-yellow-400">{service}</span>{' '}
              is ready for our team.
            </p>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-md p-3.5 text-xs text-zinc-300 space-y-1.5">
          <p>
            <span className="text-zinc-400">Phone:</span>{' '}
            <span className="tabular-nums text-white">{phone}</span>
          </p>
          <p>
            <span className="text-zinc-400">Email:</span>{' '}
            <span className="text-white break-all">{email}</span>
          </p>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed">
          Questions right away? Call{' '}
          <a
            href={BUSINESS_INFO.phoneHref}
            className="text-yellow-400 font-semibold hover:underline tabular-nums"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>{' '}
          (Mon–Sat, 9:00 AM – 5:00 PM).
        </p>

        <button
          type="button"
          onClick={handleReset}
          className="w-full py-2.5 px-4 text-xs font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors cursor-pointer"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-zinc-950/90 backdrop-blur-md border border-zinc-800 rounded-lg p-6 sm:p-7 space-y-4 shadow-2xl"
    >
      <div className="flex items-center gap-2.5 pb-1">
        <Mail className="w-5 h-5 text-yellow-400 shrink-0" />
        <h2 className="font-display text-base sm:text-lg font-bold tracking-wide text-white uppercase">
          Get Your Estimate
        </h2>
      </div>

      <div className="space-y-3">
        <div>
          <label htmlFor="hero-name" className="sr-only">
            Your Name
          </label>
          <input
            id="hero-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name *"
            className="w-full px-3.5 py-2.5 text-sm bg-zinc-900/95 border border-zinc-700 rounded-md text-white placeholder:text-zinc-400 focus:outline-none focus:border-yellow-400 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="hero-phone" className="sr-only">
            Phone Number
          </label>
          <input
            id="hero-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number *"
            className="w-full px-3.5 py-2.5 text-sm bg-zinc-900/95 border border-zinc-700 rounded-md text-white placeholder:text-zinc-400 focus:outline-none focus:border-yellow-400 transition-colors tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="hero-email" className="sr-only">
            Email Address
          </label>
          <input
            id="hero-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address *"
            className="w-full px-3.5 py-2.5 text-sm bg-zinc-900/95 border border-zinc-700 rounded-md text-white placeholder:text-zinc-400 focus:outline-none focus:border-yellow-400 transition-colors"
          />
        </div>

        <div>
          <label htmlFor="hero-service" className="sr-only">
            Select Service Needed
          </label>
          <select
            id="hero-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`w-full px-3.5 py-2.5 text-sm bg-zinc-900/95 border border-zinc-700 rounded-md focus:outline-none focus:border-yellow-400 transition-colors ${
              service ? 'text-white' : 'text-zinc-300'
            }`}
          >
            <option value="" disabled>
              Select Service Needed
            </option>
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title} className="bg-zinc-900 text-white">
                {svc.title}
              </option>
            ))}
            <option value="Multiple Pavement Services" className="bg-zinc-900 text-white">
              Multiple Pavement Services
            </option>
          </select>
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors duration-150 cursor-pointer"
      >
        <span>Request Estimate</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="text-center text-xs text-zinc-400 leading-relaxed pt-0.5 tabular-nums">
        {BUSINESS_INFO.cityStateZip} · {BUSINESS_INFO.hoursSummary}
      </p>
    </form>
  );
}
