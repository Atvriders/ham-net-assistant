import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CallsignInput } from './CallsignInput.js';

describe('CallsignInput', () => {
  it('uppercases as the user types', async () => {
    const onChange = vi.fn();
    render(<CallsignInput value="" onChange={onChange} />);
    await userEvent.type(screen.getByRole('textbox'), 'w1aw');
    expect(onChange).toHaveBeenLastCalledWith('W1AW');
  });

  it('marks invalid value as aria-invalid', () => {
    render(<CallsignInput value="X" onChange={() => {}} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('marks valid value as not invalid', () => {
    render(<CallsignInput value="W1AW" onChange={() => {}} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'false');
  });

  // Phone keyboards append a space after an autocomplete pick, and people
  // type one out of habit. A callsign never contains whitespace, so the field
  // drops it instead of handing "W1AW " to code that then rejects it.
  it('drops a trailing space as it is typed', async () => {
    const onChange = vi.fn();
    render(<CallsignInput value="" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.type(input, 'w1aw ');
    expect(onChange).toHaveBeenLastCalledWith('W1AW');
    expect(input).toHaveValue('W1AW');
    expect(input).toHaveAttribute('aria-invalid', 'false');
  });

  it('strips surrounding whitespace from a pasted callsign', async () => {
    const onChange = vi.fn();
    render(<CallsignInput value="" onChange={onChange} />);
    const input = screen.getByRole('textbox');
    await userEvent.click(input);
    await userEvent.paste(' k0abc\t');
    expect(onChange).toHaveBeenLastCalledWith('K0ABC');
    expect(input).toHaveValue('K0ABC');
  });
});
