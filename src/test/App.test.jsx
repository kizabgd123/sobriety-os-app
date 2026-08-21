import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App.jsx';

describe('Sobriety & Focus OS v2.0 - UI & Persona Integration', () => {
  it('renders user personalized header and core WHY statement', () => {
    render(<App />);
    expect(screen.getAllByText(/Sobriety & Focus OS/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/Dan 0 \(Novi Početak\)/i)).toBeInTheDocument();
    expect(screen.getByText(/"Da bih mogao biti tačan i uraditi posao od početka do kraja."/i)).toBeInTheDocument();
  });

  it('displays user triggers correctly', () => {
    render(<App />);
    expect(screen.getByText(/Okidač 1: Dosada/i)).toBeInTheDocument();
    expect(screen.getByText(/Okidač 2: Ljudi \/ Izolacija/i)).toBeInTheDocument();
    expect(screen.getByText(/Okidač 3: Internet Skrolovanje/i)).toBeInTheDocument();
  });

  it('navigates between application tabs', () => {
    render(<App />);
    
    // Switch to SOS tab
    const sosBtn = screen.getAllByRole('button', { name: /SOS Urge Surfing/i })[0];
    fireEvent.click(sosBtn);
    expect(screen.getByText(/Žudnja traje samo 15 minuta/i)).toBeInTheDocument();

    // Switch to Task Finisher
    const finisherBtn = screen.getAllByRole('button', { name: /Task Finisher/i })[0];
    fireEvent.click(finisherBtn);
    expect(screen.getByText(/Aktivna Lista Mikro-Koraka Za Današnji Posao/i)).toBeInTheDocument();
  });

  it('updates daily log state correctly', () => {
    render(<App />);
    const textarea = screen.getByPlaceholderText(/Npr\. Osetio sam dosadu/i);
    fireEvent.change(textarea, { target: { value: 'Danas sam savladao dosadu radom na prvom koraku.' } });
    expect(textarea.value).toBe('Danas sam savladao dosadu radom na prvom koraku.');

    const saveBtn = screen.getByRole('button', { name: /Sačuvaj Dnevni Log/i });
    fireEvent.click(saveBtn);
    expect(screen.getByText(/Log sačuvan uspešno!/i)).toBeInTheDocument();
  });
});
