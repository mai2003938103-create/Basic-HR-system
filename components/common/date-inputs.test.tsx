import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import '../../i18n';
import { DatePicker, isoToDmy, MonthPicker, parseDate, parseTime, TimeInput } from './date-inputs';
import { FormField } from './FormField';
import { SearchBar } from './inputs';

function Harness({ initial = '', onValue }: { initial?: string; onValue: (v: string) => void }) {
  const [v, setV] = useState(initial);
  return <DatePicker aria-label="date" value={v} onChange={(e) => { setV(e.target.value); onValue(e.target.value); }} />;
}

describe('date parsing', () => {
  it('reads dd/mm/yyyy and ISO, rejects impossible dates', () => {
    expect(parseDate('09/11/2026')).toBe('2026-11-09');
    expect(parseDate('9.1.2026')).toBe('2026-01-09');
    expect(parseDate('2026-11-09')).toBe('2026-11-09');
    expect(parseDate('31/02/2026')).toBeNull();
    expect(parseDate('09/11')).toBeNull();
    expect(parseDate('')).toBe('');
    expect(isoToDmy('2026-11-09')).toBe('09/11/2026');
    expect(parseTime('8:30')).toBe('08:30');
    expect(parseTime('24:00')).toBeNull();
  });
});

describe('DatePicker', () => {
  it('shows dd/mm/yyyy and adds the slashes while typing', async () => {
    const onValue = vi.fn();
    render(<Harness initial="2026-11-03" onValue={onValue} />);
    const input = screen.getByLabelText('date');
    expect(input).toHaveValue('03/11/2026');
    await userEvent.clear(input);
    await userEvent.type(input, '09112026');
    expect(input).toHaveValue('09/11/2026');
    expect(onValue).toHaveBeenLastCalledWith('2026-11-09');
  });

  it('picks a day from the calendar with Lao month names', async () => {
    const onValue = vi.fn();
    render(<Harness initial="2026-11-03" onValue={onValue} />);
    await userEvent.click(screen.getByRole('button', { name: 'ເປີດປະຕິທິນ' }));
    expect(screen.getByRole('combobox', { name: 'ເດືອນ' })).toHaveDisplayValue('ພະຈິກ');
    await userEvent.click(screen.getByRole('button', { name: '20/11/2026' }));
    expect(onValue).toHaveBeenLastCalledWith('2026-11-20');
    expect(screen.getByLabelText('date')).toHaveValue('20/11/2026');
  });
});

describe('SearchBar', () => {
  it('clears with the ✕ button or Escape and keeps focus in the field', async () => {
    function Box() {
      const [v, setV] = useState('');
      return <SearchBar value={v} onChange={setV} />;
    }
    render(<Box />);
    const input = screen.getByRole('searchbox', { name: 'ຄົ້ນຫາ' });
    expect(screen.queryByRole('button', { name: 'ລ້າງຄຳຄົ້ນຫາ' })).toBeNull();
    await userEvent.type(input, 'ສົມ');
    await userEvent.click(screen.getByRole('button', { name: 'ລ້າງຄຳຄົ້ນຫາ' }));
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
    await userEvent.type(input, 'E1{Escape}');
    expect(input).toHaveValue('');
  });
});

describe('MonthPicker and TimeInput', () => {
  it('labels the month in Lao and keeps 24-hour time', async () => {
    const onMonth = vi.fn();
    render(<MonthPicker aria-label="month" value="2026-11" onChange={(e) => onMonth(e.target.value)} />);
    expect(screen.getByRole('button', { name: 'month' })).toHaveTextContent('ພະຈິກ 2026');
    await userEvent.click(screen.getByRole('button', { name: 'month' }));
    await userEvent.click(screen.getByRole('button', { name: 'ມີນາ' }));
    expect(onMonth).toHaveBeenCalledWith('2026-03');

    const onTime = vi.fn();
    render(<TimeInput aria-label="time" value="08:00" onChange={(e) => onTime(e.target.value)} />);
    fireEvent.change(screen.getByLabelText('time'), { target: { value: '17:30' } });
    expect(onTime).toHaveBeenCalledWith('17:30');
  });
});

describe('inside FormField behind a wrapper (e.g. a react-hook-form Controller)', () => {
  // FormField gives id/aria props to its direct child; a wrapper drops them, so the inputs read the field context.
  const Wrapped = ({ children }: { children: React.ReactNode }) => <>{children}</>;

  it('links the label, error state and message to the actual control', () => {
    render(
      <>
        <FormField label="Date" error="errors.validation.required"><Wrapped><DatePicker value="" /></Wrapped></FormField>
        <FormField label="Time" error="errors.validation.required"><Wrapped><TimeInput value="" /></Wrapped></FormField>
        <FormField label="Month" hint="hint"><Wrapped><MonthPicker value="2026-11" /></Wrapped></FormField>
      </>,
    );
    for (const name of ['Date', 'Time']) {
      const input = screen.getByLabelText(name);
      expect(input.tagName).toBe('INPUT');
      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(document.getElementById(input.getAttribute('aria-describedby')!)).toHaveTextContent('ກະລຸນາປ້ອນຂໍ້ມູນ');
    }
    const month = screen.getByLabelText('Month');
    expect(month.tagName).toBe('BUTTON');
    expect(month).not.toHaveAttribute('aria-invalid');
    expect(month).toHaveAccessibleDescription('hint');
  });

  it('lets props given directly win over the field context', () => {
    render(<FormField label="Date" error="errors.validation.required"><Wrapped><DatePicker id="own" aria-invalid={false} value="" /></Wrapped></FormField>);
    const input = document.getElementById('own')!;
    expect(input).toHaveAttribute('aria-invalid', 'false');
    expect(input).toHaveAttribute('aria-describedby');
  });
});
