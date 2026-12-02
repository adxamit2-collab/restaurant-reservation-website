import { useState } from 'react';
import type { FormEvent } from 'react';
import { guestOptions, timeSlots } from '../data/menu';
import type { ConfirmedReservation, ReservationFormData } from '../types';

const emptyForm: ReservationFormData = {
  name: '',
  phone: '',
  date: '',
  guests: guestOptions[0],
  time: timeSlots[2],
};

function ReservationForm() {
  const [form, setForm] = useState<ReservationFormData>(emptyForm);
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null);

  function updateField(field: keyof ReservationFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setConfirmed({
      ...form,
      confirmedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setForm(emptyForm);
  }

  return (
    <section className="book" id="book">
      <h2>Reserve Your Table</h2>
      <p className="sub">We hold reservations for 15 minutes past the booking time</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={(e) => updateField('name', e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Phone number"
          value={form.phone}
          onChange={(e) => updateField('phone', e.target.value)}
          required
        />
        <input
          type="date"
          value={form.date}
          onChange={(e) => updateField('date', e.target.value)}
          required
        />
        <select
          value={form.guests}
          onChange={(e) => updateField('guests', e.target.value)}
        >
          {guestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <select
          className="full"
          value={form.time}
          onChange={(e) => updateField('time', e.target.value)}
        >
          {timeSlots.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        <button className="btn full" type="submit">
          CONFIRM RESERVATION
        </button>
      </form>
      {confirmed && (
        <div className="confirm" role="status">
          Thank you, {confirmed.name}! Your table for {confirmed.guests} is
          reserved on {confirmed.date} at {confirmed.time}. We look forward to
          serving you. (Confirmed at {confirmed.confirmedAt})
        </div>
      )}
    </section>
  );
}

export default ReservationForm;
