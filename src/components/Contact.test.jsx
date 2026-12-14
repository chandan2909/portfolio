import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Contact from './Contact';

const fillIn = () => {
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello Chandan!' } });
};

describe('Contact component', () => {
    beforeEach(() => {
        global.fetch = vi.fn();
    });

    it('renders labelled form fields', () => {
        render(<Contact />);

        expect(screen.getByRole('heading', { name: 'Contact' })).toBeInTheDocument();
        expect(screen.getByLabelText('Name')).toBeRequired();
        expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');
        expect(screen.getByLabelText('Message')).toBeRequired();
        expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
    });

    it('sends the message and confirms it', async () => {
        global.fetch.mockResolvedValueOnce({ ok: true, text: async () => JSON.stringify({ success: true }) });

        render(<Contact />);
        fillIn();
        fireEvent.click(screen.getByRole('button', { name: /send message/i }));

        await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/message sent/i));
        expect(global.fetch).toHaveBeenCalledWith('/api/send-email', expect.objectContaining({ method: 'POST' }));
    });

    it('shows the server error when sending fails', async () => {
        global.fetch.mockResolvedValueOnce({ ok: false, text: async () => JSON.stringify({ error: 'Too many requests' }) });

        render(<Contact />);
        fillIn();
        fireEvent.click(screen.getByRole('button', { name: /send message/i }));

        await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Too many requests'));
    });
});
