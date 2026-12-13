import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { submitInquiry } from "@/lib/inquiries.functions";
import { inquirySchema } from "@/lib/inquiry-schema";
import type { Dictionary } from "@/lib/i18n";
import type { Locale, Product } from "@/lib/types";

export function ContactForm({ locale, dict, products, defaultProductSlug }: { locale: Locale; dict: Dictionary; products: Product[]; defaultProductSlug?: string }) {
  const initial = products.find((p) => p.slug === defaultProductSlug)?.name[locale] ?? dict.contact.interestGeneral;
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [productInterest, setProductInterest] = useState(initial);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [invalid, setInvalid] = useState(false);
  const submit = useServerFn(submitInquiry);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (r) => {
      if (r.ok) {
        setCustomerName("");
        setPhone("");
        setMessage("");
      }
    },
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const payload = { customerName, phone, productInterest, message, locale, honeypot, ...(defaultProductSlug ? { productSlug: defaultProductSlug } : {}) };
    if (!inquirySchema.safeParse(payload).success) {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    mutation.mutate({ data: payload });
  }

  const success = mutation.data?.ok === true;
  const failed = invalid || mutation.isError || mutation.data?.ok === false;
  const input = "w-full rounded-xl border border-beige-dark bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-taupe focus:border-charcoal focus:outline-hidden";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-beige-dark/70 bg-ivory p-6 shadow-soft sm:p-8">
      <h2 className="font-serif text-2xl text-charcoal sm:text-3xl">{dict.contact.formTitle}</h2>
      <input type="text" name="company_website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="customerName" className="block text-xs font-medium text-charcoal">{dict.contact.nameLabel} *</label>
          <input id="customerName" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder={dict.contact.namePlaceholder} className={input} />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="phone" className="block text-xs font-medium text-charcoal">{dict.contact.phoneLabel} *</label>
          <input id="phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={dict.contact.phonePlaceholder} className={input} />
        </div>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="productInterest" className="block text-xs font-medium text-charcoal">{dict.contact.interestLabel}</label>
        <select id="productInterest" value={productInterest} onChange={(e) => setProductInterest(e.target.value)} className={input}>
          <option value={dict.contact.interestGeneral}>{dict.contact.interestGeneral}</option>
          {products.map((p) => <option key={p.id} value={p.name[locale]}>{p.name[locale]}</option>)}
        </select>
      </div>
      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-xs font-medium text-charcoal">{dict.contact.messageLabel}</label>
        <textarea id="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={dict.contact.messagePlaceholder} className={`${input} resize-y`} />
      </div>
      {success && (
        <div role="status" className="flex items-start gap-2.5 rounded-xl border border-champagne/40 bg-beige p-3.5 text-sm text-charcoal">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
          <p>{dict.contact.successMessage}</p>
        </div>
      )}
      {failed && !success && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 p-3.5 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{dict.contact.errorMessage}</p>
        </div>
      )}
      <button type="submit" disabled={mutation.isPending} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-8 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-champagne-dark disabled:opacity-60 sm:w-auto">
        <Send className="h-4 w-4" />
        {mutation.isPending ? dict.contact.submitting : dict.contact.submitButton}
      </button>
    </form>
  );
}
