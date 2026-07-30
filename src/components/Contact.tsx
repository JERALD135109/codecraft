import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, Calendar, Clock, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';
import { useReveal } from '@/hooks/useAnimations';
import site from '@/content/site.json';

const socials = [
  { label: 'WhatsApp', icon: MessageCircle, href: site.contact.whatsapp },
  { label: 'LinkedIn', icon: Send, href: '#' },
  { label: 'Instagram', icon: Send, href: '#' },
  { label: 'Twitter/X', icon: Send, href: '#' },
  { label: 'GitHub', icon: Send, href: '#' },
];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const revealRef = useReveal<HTMLDivElement>();
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.contact.formEndpointEmail}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('sent');
      form.reset();
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="section-pad">
      <div className="container-x">
        <div ref={revealRef} className="reveal mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 text-sm font-600 uppercase tracking-widest text-emerald-500">Contact</div>
          <h2 className="font-display text-3xl font-800 tracking-tight sm:text-4xl md:text-5xl">
            Let's build <span className="text-gradient">something great</span>
          </h2>
          <p className="mt-4 text-[var(--text-soft)]">
            Book a free consultation or send us a message. {site.contact.responseTime}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Form */}
          <div className="glass rounded-3xl p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* FormSubmit config: no captcha, custom subject, honeypot */}
              <input type="hidden" name="_subject" value="New inquiry from CodeCraft Studio site" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="John Doe" required />
                <Field label="Email" name="email" type="email" placeholder="john@company.com" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Phone" name="phone" placeholder="+1 234 567 890" />
                <Field label="Company" name="company" placeholder="Company Inc." />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-600">Project Type</label>
                <select
                  name="project_type"
                  className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-emerald-500"
                >
                  <option>Website Development</option>
                  <option>E-Commerce Development</option>
                  <option>AI Development</option>
                  <option>Mobile App</option>
                  <option>UI/UX Design</option>
                  <option>Branding</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-600">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your project..."
                  required
                  className="w-full resize-none rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
              </div>
              <MagneticButton type="submit" disabled={status === 'sending'} className="w-full" size="lg">
                {status === 'sending' && (
                  <>
                    Sending... <Loader2 className="h-4 w-4 animate-spin" />
                  </>
                )}
                {status === 'sent' && (
                  <>
                    Message Sent! <CheckCircle2 className="h-4 w-4" />
                  </>
                )}
                {status === 'error' && (
                  <>
                    Failed — try again <AlertCircle className="h-4 w-4" />
                  </>
                )}
                {status === 'idle' && (
                  <>
                    Send Message <Send className="h-4 w-4" />
                  </>
                )}
              </MagneticButton>
              {status === 'sent' && (
                <p className="text-center text-xs text-emerald-500">
                  Thanks — your message has been sent. We'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-center text-xs text-red-400">
                  Something went wrong. Please email {site.contact.email} directly.
                </p>
              )}
              <p className="text-center text-[10px] text-[var(--text-soft)]">
                First submission from this domain requires a one-time confirmation email from FormSubmit.
              </p>
            </form>
          </div>

          {/* Info + map */}
          <div className="space-y-5">
            <div className="glass rounded-3xl p-6">
              <h3 className="mb-4 font-display text-lg font-700">Get in touch</h3>
              <div className="space-y-3">
                <InfoRow icon={Mail} label={site.contact.email} />
                <InfoRow icon={Phone} label={site.contact.phone} />
                <InfoRow icon={MapPin} label={site.contact.location} />
                <InfoRow icon={Clock} label="Mon–Sat, 9:00 AM – 7:00 PM IST" />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="rounded-xl glass px-3 py-2 text-xs font-500 transition-all hover:scale-105 hover:text-emerald-500"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <div className="mt-5">
                <MagneticButton href={site.contact.whatsapp} variant="outline" className="w-full">
                  <Calendar className="h-4 w-4" /> Book Free Consultation
                </MagneticButton>
              </div>
            </div>

            {/* Map */}
            <div className="glass overflow-hidden rounded-3xl">
              <iframe
                title="Office location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.55%2C12.93%2C77.70%2C13.05&layer=mapnik"
                className="h-56 w-full grayscale-[0.3]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-600">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-emerald-500"
      />
    </div>
  );
}

function InfoRow({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500/10 text-emerald-500">
        <Icon className="h-4 w-4" />
      </div>
      {label}
    </div>
  );
}
