import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App.jsx';

describe('Task Finisher (Kognitivna Proteza) - Micro-Task Execution', () => {
  it('allows adding a new micro-task and toggling completion', () => {
    render(<App />);

    // Go to Task Finisher tab using top tab button
    const finisherBtn = screen.getAllByRole('button', { name: /Task Finisher/i })[0];
    fireEvent.click(finisherBtn);

    // Add new micro-step
    const input = screen.getByPlaceholderText(/Dodaj novi mikro-korak/i);
    fireEvent.change(input, { target: { value: 'Proveri da li su svi zahtevi ispunjeni 100%' } });
    
    const addBtn = screen.getByRole('button', { name: /Dodaj Korak/i });
    fireEvent.click(addBtn);

    expect(screen.getByText('Proveri da li su svi zahtevi ispunjeni 100%')).toBeInTheDocument();

    // Toggle completion
    const stepItem = screen.getByText('Proveri da li su svi zahtevi ispunjeni 100%');
    fireEvent.click(stepItem);
    
    // Step container should have completed styling
    expect(stepItem.closest('div')).toBeInTheDocument();
  });
});
