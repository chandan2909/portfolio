import React, { useState } from 'react';
import Section from './Section';

const EMPTY_FORM = { name: '', email: '', message: '' };

const Field = ({ id, label, children }) => (
    <div className="flex flex-col gap-1.5">
        <label htmlFor={id} className="text-[13px] font-medium text-ink">{label}</label>
        {children}
    </div>
);

const Contact = () => {
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [status, setStatus] = useState('idle'); // idle | sending | success | error
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        setErrorMessage('');

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const text = await response.text();
            const result = text ? JSON.parse(text) : {};
            if (!response.ok) throw new Error(result.error || 'Failed to send message.');
            setStatus('success');
            setFormData(EMPTY_FORM);
        } catch (err) {
            setStatus('error');
            setErrorMessage(err.message || 'Something went wrong. Please try again.');
        }
    };

    return (
        <Section id="contact" label="Contact" className="flex flex-col gap-6">
            <p className="max-w-[560px] text-[15px] leading-[1.65] text-body">
                Hiring for a backend role? Send a message and I'll reply by email.
            </p>
            <div>
                {status === 'success' ? (
                    <div role="status" className="rounded-md border border-line bg-field p-6">
                        <p className="font-semibold">Message sent</p>
                        <p className="mt-1.5 text-[15px] text-body">Thanks for getting in touch. I'll reply soon.</p>
                        <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-5">
                            Send another message
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field id="contact-name" label="Name">
                                <input id="contact-name" name="name" type="text" required autoComplete="name" value={formData.name} onChange={handleChange} className="input h-12 md:h-11" />
                            </Field>
                            <Field id="contact-email" label="Email">
                                <input id="contact-email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={handleChange} className="input h-12 md:h-11" />
                            </Field>
                        </div>
                        <Field id="contact-message" label="Message">
                            <textarea id="contact-message" name="message" rows={5} required value={formData.message} onChange={handleChange} className="input resize-y py-2.5" />
                        </Field>

                        {status === 'error' && (
                            <p role="alert" className="text-[15px] text-red-700 dark:text-red-400">{errorMessage}</p>
                        )}

                        <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:self-start">
                            {status === 'sending' ? 'Sending…' : 'Send message'}
                        </button>
                    </form>
                )}
            </div>
        </Section>
    );
};

export default Contact;
