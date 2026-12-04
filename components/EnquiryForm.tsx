'use client';
import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { company, products } from '@/lib/site';

/**
 * Set NEXT_PUBLIC_ENQUIRY_ENDPOINT (e.g. Formspree / Web3Forms) to enable live submissions.
 * Until then the form validates and shows a notice instead of sending.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || '';

type Key = 'product' | 'quantity' | 'location' | 'name' | 'mobile';
type Errors = Partial<Record<Key, string>>;

export default function EnquiryForm() {
  const pre = useSearchParams().get('product') ?? '';
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'disabled'>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const v = (k: string) => String(fd.get(k) ?? '').trim();
    const errs: Errors = {};
    if (fd.getAll('product').length === 0) errs.product = 'Choose at least one product.';
    if (!v('quantity')) errs.quantity = 'Required';
    if (!v('location')) errs.location = 'Required';
    if (v('name').length < 2) errs.name = 'Required';
    if (!/^(\+91)?[6-9]\d{9}$/.test(v('mobile').replace(/[\s-]/g, ''))) errs.mobile = 'Enter a valid 10-digit number';
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (!ENDPOINT) { setStatus('disabled'); return; }
    setStatus('sending');
    try {
      fd.set('product', fd.getAll('product').join(', '));
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
      setStatus(res.ok ? 'sent' : 'error');
      if (res.ok) form.reset();
    } catch {
      setStatus('error');
    }
  }

  const box = 'w-full min-w-0 rounded-[14px] border-[1.5px] border-charcoal/10 bg-white px-4 py-3.5 text-base placeholder:text-charcoal/50 transition focus:border-orange focus:outline-none focus:ring-4 focus:ring-orange/15 aria-[invalid=true]:border-[#B3261E] aria-[invalid=true]:bg-[#FDF1F0] max-[700px]:rounded-[13px] max-[700px]:p-3.5 max-[700px]:text-[15px]';
  const input = (k: Key, placeholder: string, rest: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input name={k} placeholder={placeholder} aria-label={placeholder.replace(' *', '')} aria-invalid={!!errors[k]} title={errors[k]} className={box} {...rest} />
  );

  return (
    <form onSubmit={onSubmit} noValidate >
      <p className="mb-2.5 text-sm font-semibold text-charcoal/70 max-[700px]:mb-1.5 max-[700px]:text-xs">What do you need?</p>
      <div role="group" aria-label="Products" className={`mb-5 flex flex-wrap gap-2 rounded-2xl max-[700px]:mb-5 max-[700px]:grid max-[700px]:grid-cols-4 max-[700px]:gap-[5px] ${errors.product ? 'outline outline-[1.5px] outline-offset-4 outline-[#B3261E]' : ''}`}>
        {products.map((p) => (
          <label key={p.slug} className="relative flex-none max-[700px]:min-w-0">
            <input type="checkbox" name="product" value={p.name} defaultChecked={pre === p.slug} className="peer absolute opacity-0" />
            <span className="inline-block cursor-pointer select-none rounded-full border border-charcoal/20 px-[18px] py-2.5 font-medium transition-colors hover:border-orange peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-orange max-[700px]:block max-[700px]:w-full max-[700px]:px-0 max-[700px]:py-[9px] max-[700px]:text-center max-[700px]:text-[12.5px]">
              {p.name}
            </span>
          </label>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 max-[700px]:gap-2.5">
        {input('quantity', 'Quantity *')}
        {input('location', 'Delivery location *', { autoComplete: 'address-level2' })}
        {input('name', 'Full name *', { autoComplete: 'name' })}
        {input('mobile', 'Mobile number *', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })}
        <textarea name="message" rows={2} placeholder="Anything else? (optional)" aria-label="Anything else" className={`${box} col-span-2 resize-none max-[700px]:h-[clamp(64px,16vh,140px)]`} />
      </div>

      <div className="mt-4 grid grid-cols-[1.4fr_1fr] gap-2.5 max-[700px]:mt-5">
        <button type="submit" disabled={status === 'sending'} className="h-[52px] rounded-[14px] bg-charcoal font-head font-bold text-white transition-colors hover:bg-orange hover:text-charcoal disabled:opacity-60 max-[700px]:h-[52px] max-[700px]:min-w-0">
          {status === 'sending' ? 'Sending…' : 'Submit enquiry →'}
        </button>
        <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hi Booma Agencies, I need a quote.')}`} target="_blank" rel="noopener"
          className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[14px] border-[1.5px] border-[#25D366]/40 bg-white font-head font-bold transition-colors hover:border-[#25D366] hover:bg-[#F0FCF4] max-[700px]:h-[52px] max-[700px]:min-w-0">
          <svg viewBox="0 0 32 32" className="h-7 w-7 flex-none max-[700px]:h-6 max-[700px]:w-6" aria-hidden><circle cx="16" cy="16" r="16" fill="#25D366" /><path d="M9 23.5l1.1-3.6A7.6 7.6 0 1116 23.6a7.6 7.6 0 01-3.6-.9z" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /><path d="M13.2 12.3c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.5.9 1.2 1.6 2.1 2.1.2.1.4.1.5 0l.6-.7c.1-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .5-.2 1.2-.7 1.5-.6.4-1.4.5-2.6 0-1.9-.8-3.3-2.3-4-3.9-.5-1.2-.3-2.3.2-3.1z" fill="#fff" /></svg>
          WhatsApp
        </a>
      </div>
      <div aria-live="polite" className="mt-2.5 text-[13px]">
        {Object.keys(errors).length > 0 && <p className="text-[#B3261E]">Please fill the highlighted fields.</p>}
        {status === 'sent' && <p>Thank you. Your enquiry has been received, and we&apos;ll be in touch soon.</p>}
        {status === 'error' && <p className="text-[#B3261E]">Something went wrong. Please try again or call us directly.</p>}
        {status === 'disabled' && <p className="text-charcoal/70">Online enquiries are being set up. Please call {company.phone} for now.</p>}
      </div>
    </form>
  );
}
