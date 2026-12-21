import { useState, useEffect, FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteContent';

interface EstimateFormProps {
  preselectedService?: string;
  initialDetails?: string;
  compact?: boolean;
}

interface FormValues {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  details: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  details?: string;
}

export function EstimateForm({
  preselectedService = '',
  initialDetails = '',
  compact = false,
}: EstimateFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: preselectedService || SERVICES[0].title,
    propertyType: 'Commercial Parking Lot',
    details: initialDetails,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      ...(preselectedService ? { service: preselectedService } : {}),
      ...(initialDetails ? { details: initialDetails } : {}),
    }));
  }, [preselectedService, initialDetails]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.service) {
      nextErrors.service = 'Please select the service you need.';
    }
    if (values.details.trim().length < 10) {
      nextErrors.details =
        'Please share brief details about your surface or project.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setValues({
      name: '',
      company: '',
      phone: '',
      email: '',
      service: preselectedService || SERVICES[0].title,
      propertyType: 'Commercial Parking Lot',
      details: '',
    });
  };

  if (submitted) {
    return (
      <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-zinc-900">
              Estimate Request Received
            </h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Thank you, {values.name}. Your inquiry for{' '}
              <span className="font-semibold text-zinc-900">
                {values.service}
              </span>{' '}
              is ready for our team.
            </p>
          </div>
        </div>

        <div className="bg-white border border-zinc-200 rounded-md p-4 text-sm text-zinc-700 space-y-2">
          <p>
            <span className="font-semibold text-zinc-900">Property Type:</span>{' '}
            {values.propertyType}
          </p>
          <p>
            <span className="font-semibold text-zinc-900">Phone:</span>{' '}
            <span className="tabular-nums">{values.phone}</span>
          </p>
          <p>
            <span className="font-semibold text-zinc-900">Email:</span>{' '}
            {values.email}
          </p>
        </div>

        <p className="text-sm text-zinc-600 leading-relaxed">
          Need immediate assistance during working hours (Mon–Sat, 9:00 AM –
          5:00 PM)? Call us directly at{' '}
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-semibold text-zinc-900 underline decoration-yellow-400 decoration-2 underline-offset-4 tabular-nums"
          >
            {BUSINESS_INFO.phoneDisplay}
          </a>{' '}
          or email{' '}
          <a
            href={BUSINESS_INFO.emailHref}
            className="font-semibold text-zinc-900 underline decoration-yellow-400 decoration-2 underline-offset-4"
          >
            {BUSINESS_INFO.email}
          </a>
          .
        </p>

        <button
          type="button"
          onClick={handleReset}
          className="px-5 py-2.5 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors cursor-pointer"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-zinc-200 rounded-lg ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      } space-y-5`}
    >
      <div className="space-y-1">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-900">
          Request a Project Estimate
        </h3>
        <p className="text-sm text-zinc-600">
          Share your pavement maintenance needs and our team will follow up.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="estimate-name"
            className="block text-sm font-medium text-zinc-800 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="estimate-name"
            type="text"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            placeholder="Your full name"
            className={`w-full px-3.5 py-2.5 text-sm bg-zinc-50 border rounded-md text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors ${
              errors.name ? 'border-red-600' : 'border-zinc-300'
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="estimate-company"
            className="block text-sm font-medium text-zinc-800 mb-1.5"
          >
            Business / Organization
          </label>
          <input
            id="estimate-company"
            type="text"
            value={values.company}
            onChange={(e) => setValues({ ...values, company: e.target.value })}
            placeholder="Optional company or property name"
            className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-md text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="estimate-phone"
            className="block text-sm font-medium text-zinc-800 mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="estimate-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="(912) 555-0199"
            className={`w-full px-3.5 py-2.5 text-sm bg-zinc-50 border rounded-md text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors tabular-nums ${
              errors.phone ? 'border-red-600' : 'border-zinc-300'
            }`}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="estimate-email"
            className="block text-sm font-medium text-zinc-800 mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="estimate-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="you@company.com"
            className={`w-full px-3.5 py-2.5 text-sm bg-zinc-50 border rounded-md text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors ${
              errors.email ? 'border-red-600' : 'border-zinc-300'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="estimate-service"
            className="block text-sm font-medium text-zinc-800 mb-1.5"
          >
            Primary Service Needed *
          </label>
          <select
            id="estimate-service"
            value={values.service}
            onChange={(e) => setValues({ ...values, service: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-md text-zinc-900 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
          >
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="ADA Compliance Markings">
              ADA Compliance Markings
            </option>
            <option value="Multiple Pavement Services">
              Multiple Pavement Services
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="estimate-property"
            className="block text-sm font-medium text-zinc-800 mb-1.5"
          >
            Property / Surface Type
          </label>
          <select
            id="estimate-property"
            value={values.propertyType}
            onChange={(e) =>
              setValues({ ...values, propertyType: e.target.value })
            }
            className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 border border-zinc-300 rounded-md text-zinc-900 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors"
          >
            <option value="Commercial Parking Lot">
              Commercial Parking Lot
            </option>
            <option value="Roadway / Municipal Street">
              Roadway / Municipal Street
            </option>
            <option value="Industrial / Warehouse Yard">
              Industrial / Warehouse Yard
            </option>
            <option value="Retail / Medical / Church Lot">
              Retail / Medical / Church Lot
            </option>
            <option value="Private Drive / Concrete Apron">
              Private Drive / Concrete Apron
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="estimate-details"
          className="block text-sm font-medium text-zinc-800 mb-1.5"
        >
          Project Details &amp; Location *
        </label>
        <textarea
          id="estimate-details"
          rows={compact ? 3 : 4}
          value={values.details}
          onChange={(e) => setValues({ ...values, details: e.target.value })}
          placeholder="Tell us the city or property address, approximate surface condition, and timeline."
          className={`w-full px-3.5 py-2.5 text-sm bg-zinc-50 border rounded-md text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-zinc-900 transition-colors ${
            errors.details ? 'border-red-600' : 'border-zinc-300'
          }`}
        />
        {errors.details && (
          <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.details}</span>
          </p>
        )}
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-zinc-950 bg-yellow-400 rounded-md hover:bg-yellow-300 transition-colors duration-150 cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>Submit Estimate Request</span>
      </button>
    </form>
  );
}
