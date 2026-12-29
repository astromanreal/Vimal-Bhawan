import { useState } from 'react';
import { Check, Edit3, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { HouseRule, PolicyConfig, StayQuery } from '../types';
import { DEFAULT_POLICY_CONFIG } from '../data/siteData';
import { StaySelector } from '../components/StaySelector';

interface PoliciesPageProps {
  stay: StayQuery;
  onStayChange: (next: StayQuery) => void;
  policies: PolicyConfig;
  onPoliciesChange: (next: PolicyConfig) => void;
}

const CHECKIN_OPTIONS = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM'];
const CHECKOUT_OPTIONS = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM'];

export function PoliciesPage({
  stay,
  onStayChange,
  policies,
  onPoliciesChange,
}: PoliciesPageProps) {
  const [editMode, setEditMode] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const flashSaved = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const updateField = <K extends keyof PolicyConfig>(field: K, value: PolicyConfig[K]) => {
    onPoliciesChange({ ...policies, [field]: value });
  };

  const updateRule = (id: string, key: keyof Omit<HouseRule, 'id'>, value: string) => {
    const nextRules = policies.rules.map((r) => (r.id === id ? { ...r, [key]: value } : r));
    updateField('rules', nextRules);
  };

  const addRule = () => {
    const nextRule: HouseRule = {
      id: `rule-${Date.now()}`,
      title: 'New House Rule',
      description: 'Add details here for your guests.',
    };
    updateField('rules', [...policies.rules, nextRule]);
  };

  const removeRule = (id: string) => {
    updateField(
      'rules',
      policies.rules.filter((r) => r.id !== id)
    );
  };

  const handleReset = () => {
    onPoliciesChange(DEFAULT_POLICY_CONFIG);
    flashSaved();
  };

  const handleDoneEditing = () => {
    setEditMode(false);
    flashSaved();
  };

  return (
    <div className="animate-page-reveal">
      {/* Header */}
      <section className="border-b border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <p className="text-xs font-medium text-[#8A6D3B] mb-2">Policies &amp; House Rules</p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#141413] mb-4">
                Check-in guidelines &amp; pilgrim etiquette
              </h1>
              <p className="text-base text-[#52524E] leading-relaxed">
                Designed to keep the premises calm, clean, and respectful for all visiting families
                and yatris. Management can freely edit timings and house rules below for this
                client-ready demo.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-start md:self-auto">
              {editMode ? (
                <>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#52524E] border border-[#CECCC4] bg-[#FFFFFF] hover:text-[#141413] hover:border-[#141413] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset Defaults</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDoneEditing}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#FAFAF8] bg-[#1E3A2F] hover:bg-[#162B23] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Save &amp; Done</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditMode(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#141413] border border-[#CECCC4] bg-[#FFFFFF] hover:border-[#141413] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#1E3A2F]" aria-hidden="true" />
                  <span>Edit Rules &amp; Times</span>
                </button>
              )}
            </div>
          </div>

          {savedNotice && (
            <p className="mt-4 text-xs font-medium text-[#1E3A2F]" role="status">
              Changes saved locally in your browser for this demonstration.
            </p>
          )}
        </div>
      </section>

      {/* Dynamic Check-in & Check-out Selector */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
        <h2 className="font-display text-3xl font-medium text-[#141413] mb-5">
          Check-in &amp; check-out selector
        </h2>

        <StaySelector stay={stay} onChange={onStayChange} compact />

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-[#E5E4DF] bg-[#FFFFFF] p-6">
            <label
              htmlFor="policy-checkin"
              className="block text-xs font-medium text-[#8A6D3B] mb-2"
            >
              Standard Check-in Time
            </label>
            {editMode ? (
              <select
                id="policy-checkin"
                value={policies.standardCheckIn}
                onChange={(e) => updateField('standardCheckIn', e.target.value)}
                className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] mb-3"
              >
                {CHECKIN_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            ) : (
              <p className="font-display text-3xl font-medium text-[#141413] tabular-nums mb-3">
                {policies.standardCheckIn}
              </p>
            )}
            {editMode ? (
              <textarea
                rows={3}
                value={policies.earlyArrivalNote}
                onChange={(e) => updateField('earlyArrivalNote', e.target.value)}
                aria-label="Early arrival note"
                className="w-full p-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4]"
              />
            ) : (
              <p className="text-sm text-[#52524E] leading-relaxed">{policies.earlyArrivalNote}</p>
            )}
          </div>

          <div className="border border-[#E5E4DF] bg-[#FFFFFF] p-6">
            <label
              htmlFor="policy-checkout"
              className="block text-xs font-medium text-[#8A6D3B] mb-2"
            >
              Standard Check-out Time
            </label>
            {editMode ? (
              <select
                id="policy-checkout"
                value={policies.standardCheckOut}
                onChange={(e) => updateField('standardCheckOut', e.target.value)}
                className="w-full h-11 px-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4] mb-3"
              >
                {CHECKOUT_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            ) : (
              <p className="font-display text-3xl font-medium text-[#141413] tabular-nums mb-3">
                {policies.standardCheckOut}
              </p>
            )}
            {editMode ? (
              <textarea
                rows={3}
                value={policies.lateCheckoutNote}
                onChange={(e) => updateField('lateCheckoutNote', e.target.value)}
                aria-label="Late check-out note"
                className="w-full p-3 text-sm text-[#141413] bg-[#FAFAF8] border border-[#CECCC4]"
              />
            ) : (
              <p className="text-sm text-[#52524E] leading-relaxed">{policies.lateCheckoutNote}</p>
            )}
          </div>
        </div>
      </section>

      {/* Editable House Rules */}
      <section className="border-t border-[#E5E4DF] bg-[#FFFFFF]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-3xl font-medium text-[#141413]">
                Basic house rules
              </h2>
              <p className="text-xs text-[#6E6D67] mt-1">
                {editMode
                  ? 'Editing mode active — click Save & Done when finished. Changes persist locally.'
                  : 'Click "Edit Rules & Times" above to customize any rule for client presentation.'}
              </p>
            </div>
            {editMode && (
              <button
                type="button"
                onClick={addRule}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#1E3A2F] border border-[#1E3A2F] hover:bg-[#E9EEEB] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Rule</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-[#E5E4DF] border-t border-b border-[#E5E4DF]">
            {policies.rules.map((rule, idx) => (
              <div key={rule.id} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                <p className="md:col-span-1 text-xs font-medium text-[#8A6D3B] tabular-nums pt-1">
                  {String(idx + 1).padStart(2, '0')}.
                </p>

                {editMode ? (
                  <div className="md:col-span-10 space-y-2.5">
                    <input
                      type="text"
                      value={rule.title}
                      onChange={(e) => updateRule(rule.id, 'title', e.target.value)}
                      aria-label={`Rule ${idx + 1} title`}
                      className="w-full h-10 px-3 text-base font-medium text-[#141413] bg-[#FAFAF8] border border-[#CECCC4]"
                    />
                    <textarea
                      rows={3}
                      value={rule.description}
                      onChange={(e) => updateRule(rule.id, 'description', e.target.value)}
                      aria-label={`Rule ${idx + 1} description`}
                      className="w-full p-3 text-sm text-[#52524E] bg-[#FAFAF8] border border-[#CECCC4]"
                    />
                  </div>
                ) : (
                  <>
                    <h3 className="md:col-span-4 font-display text-2xl font-medium text-[#141413]">
                      {rule.title}
                    </h3>
                    <p className="md:col-span-7 text-sm text-[#52524E] leading-relaxed">
                      {rule.description}
                    </p>
                  </>
                )}

                {editMode && (
                  <div className="md:col-span-1 flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => removeRule(rule.id)}
                      aria-label={`Remove ${rule.title}`}
                      className="inline-flex items-center justify-center w-9 h-9 text-[#6E6D67] hover:text-[#991B1B] border border-[#E5E4DF] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Deposit / Donation Policy Note */}
          <div className="mt-10 bg-[#F3F2EE] border border-[#E5E4DF] p-6">
            <p className="text-xs font-medium text-[#8A6D3B] mb-2">
              Confirmation &amp; Deposit Note
            </p>
            {editMode ? (
              <textarea
                rows={2}
                value={policies.depositPolicyNote}
                onChange={(e) => updateField('depositPolicyNote', e.target.value)}
                aria-label="Deposit and donation policy note"
                className="w-full p-3 text-sm text-[#141413] bg-[#FFFFFF] border border-[#CECCC4]"
              />
            ) : (
              <p className="text-sm text-[#141413] leading-relaxed">{policies.depositPolicyNote}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
