import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const fields = [
  { name: 'name', label: 'Your name', autoComplete: 'name', placeholder: 'Jane Smith' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', placeholder: 'jane@company.com' },
  { name: 'subject', label: 'What are you building?', placeholder: 'e.g. Automate invoice processing' },
  { name: 'message', label: 'Tell me about the project', placeholder: 'What does the process look like today? What would a better workflow do?' },
];

export default function ContactForm({ suggestedSubject, onProgress }) {
  const [subject, setSubject] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const editedSubject = useRef(false);
  const submitting = useRef(false);

  useEffect(() => {
    if (!editedSubject.current) setSubject(suggestedSubject);
  }, [suggestedSubject]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(fields.map(({ name }) => [name, String(data.get(name) || '').trim()]));
    const nextErrors = {};

    for (const { name } of fields) {
      if (!values[name]) nextErrors[name] = 'Please fill out this field.';
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      setStatus('idle');
      form.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    submitting.current = true;
    setStatus('pending');
    try {
      const response = await fetch('https://formspree.io/f/xrbqbjbk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      onProgress?.(0);
      editedSubject.current = false;
      setSubject(suggestedSubject);
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form className="inquiry-form" onInput={event => {
      const values = new FormData(event.currentTarget);
      onProgress?.(fields.filter(({ name }) => values.get(name)?.trim()).length);
    }} onSubmit={handleSubmit} aria-busy={status === 'pending'} noValidate>
      <fieldset disabled={status === 'pending'}>
        {fields.map(({ name, label, type = 'text', autoComplete, placeholder }) => {
          const props = {
            id: `inquiry-${name}`, name, placeholder, required: true, autoComplete,
            'aria-invalid': errors[name] ? true : undefined,
            'aria-describedby': errors[name] ? `inquiry-${name}-error` : undefined,
          };
          return (
            <div className="inquiry-field" key={name}>
              <label htmlFor={props.id}>{label}</label>
              {name === 'message' ? <textarea {...props} rows={5} /> : (
                <input {...props} type={type} {...(name === 'subject' && {
                  value: subject,
                  onChange: (event) => {
                    editedSubject.current = true;
                    setSubject(event.target.value);
                  },
                })} />
              )}
              {errors[name] && <p className="inquiry-error" id={`inquiry-${name}-error`}>{errors[name]}</p>}
            </div>
          );
        })}
        <button className="site-button site-button-primary" type="submit">{status === 'pending' ? 'Sending…' : 'Send project inquiry'} <ArrowUpRight size={17} /></button>
      </fieldset>
      <div className="inquiry-feedback" role="status">
        {status === 'success' && <p><CheckCircle2 size={18} /> Thanks. Your inquiry was sent.</p>}
        {status === 'pending' && <p>Sending your inquiry.</p>}
      </div>
      {status === 'error' && <p className="inquiry-error" role="alert">Your message could not be sent. Your details are still here. Try again or email me directly.</p>}
    </form>
  );
}
