import React from 'react';
import { Input } from './ui/Input.js';
import { CALLSIGN_RE, normalizeCallsign } from '../lib/callsignName.js';

interface Props extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: string;
  onChange: (next: string) => void;
}

export const CallsignInput = React.forwardRef<HTMLInputElement, Props>(
  function CallsignInput({ value, onChange, ...rest }, ref) {
    const [internal, setInternal] = React.useState(value);
    React.useEffect(() => {
      setInternal(value);
    }, [value]);
    const valid = CALLSIGN_RE.test(normalizeCallsign(internal));
    return (
      <Input
        ref={ref}
        {...rest}
        value={internal}
        aria-invalid={internal.length === 0 ? undefined : !valid}
        onChange={(e) => {
          // Whitespace is dropped as it arrives (typed, pasted, or appended by
          // a phone keyboard after an autocomplete pick), so every consumer
          // gets the callsign it would store.
          const next = normalizeCallsign(e.target.value);
          setInternal(next);
          onChange(next);
        }}
        placeholder="W1AW"
      />
    );
  },
);
