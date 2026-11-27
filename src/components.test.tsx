import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { IncrementalStepperCounter, stepValue } from './components/incremental-stepper-counter';
import { InputField } from './components/input-field';
import { ListItem } from './components/list-item';
import { Notice } from './components/notice';
import { SegmentedControl } from './components/segmented-control';
import { formatTime, TimerDisplay } from './components/timer-display';
import { Badge } from './primitives/badge';
import { Button, buttonVariants } from './primitives/button';
import { Dialog } from './primitives/dialog';
import { cn } from './utils';

describe('Button', () => {
  it('is a button with its text and responds to a press', () => {
    const onPress = vi.fn();
    render(<Button onPress={onPress}>Guardar</Button>);

    fireEvent.click(screen.getByRole('button', { name: 'Guardar' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('disabled: says so and ignores presses', () => {
    const onPress = vi.fn();
    render(
      <Button disabled onPress={onPress}>
        Guardar
      </Button>,
    );
    const boton = screen.getByRole('button', { name: 'Guardar' });

    fireEvent.click(boton);

    expect(onPress).not.toHaveBeenCalled();
    expect(boton.getAttribute('aria-disabled')).toBe('true');
  });

  it('same variants as honey-badger-react, and 56 dp by default', () => {
    expect(buttonVariants()).toContain('bg-primary');
    expect(buttonVariants()).toContain('h-14');
    expect(buttonVariants({ variant: 'outline', size: 'sm' })).toContain('border-input');
    expect(cn('h-10 px-4', 'h-14')).toBe('px-4 h-14');
  });
});

describe('IncrementalStepperCounter', () => {
  function Contador({ inicial = 5 }: { inicial?: number }) {
    const [v, setV] = useState(inicial);
    return (
      <IncrementalStepperCounter
        label="Repeticiones"
        value={v}
        onChange={setV}
        min={0}
        max={6}
        decrementLabel="Una menos"
        incrementLabel="Una más"
      />
    );
  }

  it('+ and − change the value within its limits', () => {
    render(<Contador />);

    fireEvent.click(screen.getByRole('button', { name: 'Una más' }));
    expect(screen.getByText('6')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Una más' })); // ya está en el máximo
    expect(screen.getByText('6')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Una más' }).getAttribute('aria-disabled')).toBe('true');

    fireEvent.click(screen.getByRole('button', { name: 'Una menos' }));
    expect(screen.getByText('5')).toBeTruthy();
  });

  it('one step stays within the limits and on the grid, without float noise', () => {
    expect(stepValue(82.5, 2.5, { min: 0, max: 300, step: 2.5 })).toBe(85);
    expect(stepValue(0.2, 0.1, { step: 0.1 })).toBe(0.3);
    expect(stepValue(6, 1, { min: 0, max: 6 })).toBe(6); // a screen reader action past the max
    expect(stepValue(0, -1, { min: 0, max: 6 })).toBe(0);
    expect(stepValue(7.3, 0, { step: 0.5 })).toBe(7.5);
  });

  it('a screen reader sees it as adjustable, with its value', () => {
    render(<Contador inicial={3} />);

    const ajustable = screen.getByRole('slider');
    expect(ajustable.getAttribute('aria-valuenow')).toBe('3');
    expect(ajustable.getAttribute('aria-valuetext')).toBe('3');
  });
});

describe('SegmentedControl', () => {
  it('is a radio group and changing the option tells the app', () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        label="Unidades"
        value="kg"
        onValueChange={onValueChange}
        options={[
          { value: 'kg', label: 'kg' },
          { value: 'lb', label: 'lb' },
        ]}
      />,
    );

    expect(screen.getByRole('radiogroup', { name: 'Unidades' })).toBeTruthy();
    expect(screen.getByRole('radio', { name: 'kg' }).getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('radio', { name: 'kg' })); // ya elegida: no avisa
    fireEvent.click(screen.getByRole('radio', { name: 'lb' }));

    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith('lb');
  });
});

describe('InputField', () => {
  it('shows the help, and an error instead when there is one, announced', () => {
    const { rerender } = render(<InputField label="Peso" description="En kg" value="" onChangeText={() => undefined} />);
    expect(screen.getByText('En kg')).toBeTruthy();

    rerender(<InputField label="Peso" description="En kg" error="Tiene que ser un número" value="x" onChangeText={() => undefined} />);

    expect(screen.queryByText('En kg')).toBeNull();
    expect(screen.getByRole('alert').textContent).toBe('Tiene que ser un número');
    expect(screen.getByLabelText('Peso').getAttribute('aria-invalid')).toBe('true');
  });
});

describe('Dialog', () => {
  it('only when open; the backdrop closes it', () => {
    const onOpenChange = vi.fn();
    const { rerender } = render(
      <Dialog open={false} onOpenChange={onOpenChange} title="¿Borrar la serie?" closeLabel="Cerrar" />,
    );
    expect(screen.queryByText('¿Borrar la serie?')).toBeNull();

    rerender(<Dialog open onOpenChange={onOpenChange} title="¿Borrar la serie?" closeLabel="Cerrar" />);
    expect(screen.getByRole('dialog', { name: '¿Borrar la serie?' })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar' }));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe('ListItem, Badge, Notice', () => {
  it('a row with onPress is a button; without it, just text', () => {
    const onPress = vi.fn();
    render(
      <>
        <ListItem title="Sentadilla" description="4 × 8" onPress={onPress} />
        <ListItem title="Press banca" />
      </>,
    );

    fireEvent.click(screen.getByRole('button', { name: /Sentadilla/ }));
    expect(onPress).toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: /Press banca/ })).toBeNull();
  });

  it('badge and notice show their text; a destructive notice is an alert', () => {
    render(
      <>
        <Badge variant="reward">Récord</Badge>
        <Notice variant="destructive" title="Sin conexión">
          Se guardará al volver la red.
        </Notice>
      </>,
    );

    expect(screen.getByText('Récord')).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toContain('Se guardará al volver la red.');
  });
});

describe('TimerDisplay', () => {
  it('formats minutes and hours with fixed seconds', () => {
    expect(formatTime(90)).toBe('1:30');
    expect(formatTime(5)).toBe('0:05');
    expect(formatTime(3725)).toBe('1:02:05');
    expect(formatTime(-3)).toBe('0:00');
    expect(formatTime(59.9)).toBe('0:59');
  });

  it('a screen reader hears the label from the app', () => {
    render(<TimerDisplay seconds={90} accessibilityLabel="1 minuto 30 segundos" />);

    expect(screen.getByLabelText('1 minuto 30 segundos').textContent).toBe('1:30');
  });
});
