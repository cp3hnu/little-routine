"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BrandLogo } from "./brand-logo";
import { ChildForm } from "./child-form";
import { useI18n } from "./locale-provider";
import { Modal } from "./modal";

export function EmptyChildren({
  ctaLabel,
  onCta,
  centered = false,
}: {
  ctaLabel?: string;
  onCta?: () => void;
  centered?: boolean;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const label = ctaLabel || t.addChild;
  const [addOpen, setAddOpen] = useState(false);
  const [name, setName] = useState("");
  const [wake, setWake] = useState("07:00");
  const [sleep, setSleep] = useState("21:30");
  const [saving, setSaving] = useState(false);

  function openAdd() {
    if (onCta) {
      onCta();
      return;
    }
    setName("");
    setWake("07:00");
    setSleep("21:30");
    setAddOpen(true);
  }

  async function createChild() {
    if (!name.trim()) return;
    setSaving(true);
    const res = await fetch("/api/children", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        targetWakeTime: wake,
        targetSleepTime: sleep,
      }),
    });
    setSaving(false);
    if (!res.ok) return;
    setAddOpen(false);
    router.refresh();
  }

  const card = (
    <div className="empty-children">
      <BrandLogo size="lg" />

      <div className="empty-children-copy">
        <p className="empty-children-kicker">{t.emptyChildrenKicker}</p>
        <h2 className="empty-children-title">{t.emptyChildrenTitle}</h2>
        <p className="empty-children-desc">{t.emptyChildrenDesc}</p>
      </div>

      <button type="button" className="empty-children-cta" onClick={openAdd}>
        {label}
      </button>
    </div>
  );

  const modal =
    !onCta ? (
      <Modal open={addOpen} title={t.addChild} onClose={() => setAddOpen(false)}>
        <ChildForm
          name={name}
          wake={wake}
          sleep={sleep}
          setName={setName}
          setWake={setWake}
          setSleep={setSleep}
          saving={saving}
          onCancel={() => setAddOpen(false)}
          onSave={createChild}
        />
      </Modal>
    ) : null;

  if (!centered) {
    return (
      <>
        {card}
        {modal}
      </>
    );
  }

  return (
    <>
      <div className="empty-children-stage">{card}</div>
      {modal}
    </>
  );
}
