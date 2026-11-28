"use client";

import { useI18n } from "./locale-provider";
import { TimePicker } from "./time-picker";

export function ChildForm({
  name,
  wake,
  sleep,
  setName,
  setWake,
  setSleep,
  saving,
  onCancel,
  onSave,
}: {
  name: string;
  wake: string;
  sleep: string;
  setName: (v: string) => void;
  setWake: (v: string) => void;
  setSleep: (v: string) => void;
  saving: boolean;
  onCancel: () => void;
  onSave: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className="space-y-3">
      <div>
        <label className="label">{t.childName}</label>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label">{t.targetWake}</label>
          <TimePicker value={wake} onChange={setWake} />
        </div>
        <div>
          <label className="label">{t.targetSleep}</label>
          <TimePicker value={sleep} onChange={setSleep} />
        </div>
      </div>
      <div className="flex gap-2 pt-1">
        <button type="button" className="btn btn-ghost flex-1" onClick={onCancel}>
          {t.cancel}
        </button>
        <button type="button" className="btn btn-primary flex-1" disabled={saving || !name.trim()} onClick={onSave}>
          {t.save}
        </button>
      </div>
    </div>
  );
}
