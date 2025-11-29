'use client';

import { useState } from 'react';

export default function Page() {
  const [expr, setExpr] = useState('');
  const [placeholderZero, setPlaceholderZero] = useState(true);

  const push = (value: string) => {
    if (placeholderZero) {
      if (/^[+\-*/.]$/.test(value)) return;
      setExpr(value);
      setPlaceholderZero(false);
      return;
    }

    if (/^[+\-*/]$/.test(value) && /[+\-*/]$/.test(expr)) {
      setExpr((s) => s.replace(/[+\-*/]+$/, value));
      return;
    }

    if (value === '.') {
      const parts = expr.split(/[+\-*/]/);
      const last = parts[parts.length - 1];
      if (last.includes('.')) return;
      if (last === '') {
        setExpr((s) => s + '0.');
        return;
      }
    }

    setExpr((s) => s + value);
  };

  const clear = () => {
    setExpr('');
    setPlaceholderZero(true);
  };

  const backspace = () => {
    if (placeholderZero) return;
    setExpr((s) => {
      const next = s.slice(0, -1);
      if (next === '') setPlaceholderZero(true);
      return next;
    });
  };

  const evaluate = () => {
    if (placeholderZero || expr.trim() === '') return;
    try {
      const sanitized = expr.replace(/[^0-9.+\-*/() ]/g, '');
      // eslint-disable-next-line no-new-func
      const result = Function(`return (${sanitized})`)();
      setExpr(String(result));
      setPlaceholderZero(false);
    } catch (e) {
      setExpr('Error');
      setPlaceholderZero(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-8">
      <div className="w-[360px] max-w-[95vw] bg-slate-900 text-slate-50 rounded-xl p-4 box-border">
        <div
          className="h-16 bg-slate-800 rounded-md flex items-center justify-end px-3 text-2xl overflow-hidden whitespace-nowrap truncate mb-3"
          aria-live="polite"
        >
          {placeholderZero ? '0' : expr || '0'}
        </div>

        <div className="grid grid-cols-4 auto-rows-[64px] gap-2">
          {/* Row 1 */}
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={clear}
            title="Clear"
            aria-label="Clear"
          >
            C
          </button>

          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={backspace}
            title="Backspace"
            aria-label="Backspace"
          >
            A
          </button>

          <button
            className="rounded-lg bg-gray-500 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('/')}
            aria-label="Divide"
          >
            ÷
          </button>

          <button
            className="rounded-lg bg-gray-500 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('*')}
            aria-label="Multiply"
          >
            ×
          </button>

          {/* Row 2 */}
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('7')}
          >
            7
          </button>
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('8')}
          >
            8
          </button>
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('9')}
          >
            9
          </button>
          <button
            className="rounded-lg bg-gray-500 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('-')}
          >
            -
          </button>

          {/* Row 3 */}
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('4')}
          >
            4
          </button>
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('5')}
          >
            5
          </button>
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('6')}
          >
            6
          </button>
          <button
            className="rounded-lg bg-gray-500 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('+')}
          >
            +
          </button>

          {/* Row 4 */}
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('1')}
          >
            1
          </button>
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('2')}
          >
            2
          </button>
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('3')}
          >
            3
          </button>

          <button
            className="rounded-lg bg-emerald-500 text-white text-lg font-semibold flex items-center justify-center select-none row-span-2 col-start-4"
            onClick={evaluate}
            aria-label="Equals"
          >
            =
          </button>

          {/* Row 5 */}
          <button
            className="rounded-lg bg-slate-800 text-white text-lg font-semibold flex items-center justify-center select-none col-span-2"
            onClick={() => push('0')}
          >
            0
          </button>
          <button
            className="rounded-lg bg-gray-700 text-white text-lg font-semibold flex items-center justify-center select-none"
            onClick={() => push('.')}
          >
            .
          </button>
          <div />
        </div>
      </div>
    </div>
  );
}
