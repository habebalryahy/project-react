/*
React Simple Calculator using Bootstrap

How to use:
1. تأكد أن Bootstrap CSS مضاف (مثلاً داخل index.html):
   <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
2. احفظ هذا الملف باسم CalculatorApp.jsx واستورده في مشروعك (<CalculatorApp />).
*/

import React, { useState, useEffect, useRef, useCallback } from "react";

export default function CalculatorApp() {
  const [expr, setExpr] = useState("");
  const displayRef = useRef(null);

  // Allowed characters: digits, operators + - * / %, parentheses, dot and spaces
  const isValidExpression = useCallback((s) => {
    const t = s.replace(/\s+/g, "");
    return /^[-+\d/*().%\s]*$/.test(t) && !/[^\d]\./.test(t);
  }, []);

  const append = useCallback(
    (value) => {
      setExpr((prev) => {
        const next = prev + value;
        return isValidExpression(next) ? next : prev;
      });
    },
    [isValidExpression]
  );

  const togglePlusMinus = useCallback(() => {
    setExpr((s) => {
      if (!s) return s;
      const match = s.match(/(.*?)([-+]?\d*\.?\d+|\))$/);
      if (!match) return s;
      const prefix = match[1] || "";
      const last = match[2];
      if (last === ")") return s;
      const num = parseFloat(last);
      if (Number.isNaN(num)) return s;
      return prefix + (-num).toString();
    });
  }, []);

  const applyPercent = useCallback(() => {
    setExpr((s) => {
      if (!s) return s;
      const m = s.match(/(.*?)([-+]?\d*\.?\d+)$/);
      if (!m) return s;
      const prefix = m[1] || "";
      const num = parseFloat(m[2]);
      if (Number.isNaN(num)) return s;
      return prefix + (num / 100).toString();
    });
  }, []);

  const evaluateExpression = useCallback(
    () => {
      if (!expr) return;
      if (!isValidExpression(expr)) {
        setExpr("Error");
        return;
      }
      try {
        let sanitized = expr.replace(/\s+/g, "").replace(/--/g, "+");
        if (/[-+/*.%]$/.test(sanitized)) {
          setExpr("Error");
          return;
        }
        // eslint-disable-next-line no-new-func
        const result = Function(`"use strict"; return (${sanitized})`)();
        setExpr(String(result));
      } catch {
        setExpr("Error");
      }
    },
    [expr, isValidExpression]
  );

  const handleButton = useCallback(
    (key) => {
      switch (key) {
        case "C":
          setExpr("");
          break;
        case "⌫":
          setExpr((s) => s.slice(0, -1));
          break;
        case "=":
          evaluateExpression();
          break;
        case "+/-":
          togglePlusMinus();
          break;
        case "%":
          applyPercent();
          break;
        default:
          append(key);
      }
    },
    [append, togglePlusMinus, applyPercent, evaluateExpression]
  );

  // Keyboard support
  useEffect(() => {
    const handler = (e) => {
      const key = e.key;
      if (/^[0-9]$/.test(key)) {
        append(key);
      } else if (key === ".") append(".");
      else if (key === "Enter") {
        e.preventDefault();
        evaluateExpression();
      } else if (key === "Backspace") handleButton("⌫");
      else if (key === "Escape") handleButton("C");
      else if (["+", "-", "*", "/", "(", ")"].includes(key)) append(key);
      else if (key === "%") handleButton("%");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [append, evaluateExpression, handleButton]);

  // Buttons layout
  const buttons = [
    ["C", "⌫", "%", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["+/-", "0", ".", "="],
  ];

  return (
    <div className="container py-4" style={{ maxWidth: 420 }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title text-center mb-3">
            آلة حاسبة بسيطة (React + Bootstrap)
          </h5>

          <div className="mb-3">
            <input
              ref={displayRef}
              className="form-control form-control-lg text-end fs-4"
              value={expr}
              onChange={(e) => {
                const v = e.target.value;
                if (isValidExpression(v)) setExpr(v);
              }}
              placeholder="0"
              aria-label="display"
            />
          </div>

          <div className="d-grid gap-2">
            {buttons.map((row, rIdx) => (
              <div className="d-flex gap-2" key={rIdx}>
                {row.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`btn ${
                      b === "="
                        ? "btn-primary"
                        : ["/", "*", "-", "+"].includes(b)
                        ? "btn-outline-secondary"
                        : "btn-light"
                    } flex-fill py-3`}
                    onClick={() => handleButton(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <p className="text-muted small mt-3 mb-0">
            ملاحظة: يتم التحقق من التعبير قبل التقييم. دعم للوحة المفاتيح متوفر
            (Enter, Backspace, Escape).
          </p>
        </div>
      </div>
    </div>
  );
}
