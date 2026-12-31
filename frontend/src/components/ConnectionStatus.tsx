import { useEffect, useState } from "react";
import { fetchApiHealth, fetchDbHealth } from "../lib/api";

type CheckState = "checking" | "up" | "down";

interface Checks {
  api: CheckState;
  db: CheckState;
}

const LABELS: Record<CheckState, string> = {
  checking: "جارٍ الفحص…",
  up: "متصل",
  down: "غير متصل",
};

function Chip({ title, state }: { title: string; state: CheckState }) {
  return (
    <div className={`status-chip status-chip--${state}`}>
      <span className="status-dot" aria-hidden="true" />
      <span className="status-title">{title}</span>
      <span className="status-value">{LABELS[state]}</span>
    </div>
  );
}

export default function ConnectionStatus() {
  const [checks, setChecks] = useState<Checks>({ api: "checking", db: "checking" });

  useEffect(() => {
    const controller = new AbortController();

    fetchApiHealth(controller.signal)
      .then(() => setChecks((prev) => ({ ...prev, api: "up" })))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("API health check failed", error);
        setChecks((prev) => ({ ...prev, api: "down" }));
      });

    fetchDbHealth(controller.signal)
      .then((result) =>
        setChecks((prev) => ({ ...prev, db: result.status === "ok" ? "up" : "down" })),
      )
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Database health check failed", error);
        setChecks((prev) => ({ ...prev, db: "down" }));
      });

    return () => controller.abort();
  }, []);

  return (
    <section className="status-panel" aria-label="حالة النظام">
      <div className="status-panel__head">
        <h2 className="status-panel__title">حالة النسخة الأولية</h2>
        <span className="status-panel__hint">فحص مباشر للواجهة والخادم وقاعدة البيانات</span>
      </div>
      <div className="status-grid">
        <Chip title="الواجهة" state="up" />
        <Chip title="الخادم (API)" state={checks.api} />
        <Chip title="قاعدة البيانات" state={checks.db} />
      </div>
    </section>
  );
}
