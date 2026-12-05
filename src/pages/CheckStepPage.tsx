import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CheckStep, useCheckFlow } from '../context/CheckFlowContext';
import { UploadBatch } from '../features/check/UploadBatch';
import { VerdictDashboard } from '../features/check/VerdictDashboard';
import { DocumentInspector } from '../features/check/DocumentInspector';
import { ApprovalGate } from '../features/check/ApprovalGate';

const STEPS: CheckStep[] = ['upload', 'verdict', 'inspect', 'approve'];

/** /check/:step — one focused screen per step of the check workflow. */
export const CheckStepPage: React.FC = () => {
  const { step } = useParams();
  const { lang, copy } = useLanguage();
  const flow = useCheckFlow();

  if (!STEPS.includes(step as CheckStep)) return <Navigate to="/check" replace />;
  const current = step as CheckStep;
  const currentNum = STEPS.indexOf(current) + 1;

  const back = (to: string) => (
    <Link to={to} className="btn-secondary">
      <ArrowLeft size={15} />
      {copy.backBtn}
    </Link>
  );

  return (
    <div className="main-container">
      <nav className="flow-stepper" aria-label="Check steps">
        {STEPS.map((id, i) => {
          const isActive = current === id;
          const isDone = currentNum > i + 1 || (id === 'approve' && flow.isApproved);
          return (
            <Link
              key={id}
              to={`/check/${id}`}
              className={`step-pill ${isActive ? 'is-active' : ''} ${isDone && !isActive ? 'is-done' : ''}`}
              aria-current={isActive ? 'step' : undefined}
            >
              <span className="step-num">{i + 1}</span>
              <span className="step-label">{copy.steps[id].title}</span>
            </Link>
          );
        })}
      </nav>

      {current === 'upload' && (
        <>
          <UploadBatch
            lang={lang}
            copy={copy}
            slots={flow.slots}
            onUpdateSlot={flow.setSlot}
            onLoadSample={flow.startDemo}
            onRunCheck={flow.runCheck}
          />
          <div className="layer-footer">{back('/check')}</div>
        </>
      )}

      {current === 'verdict' && (
        <>
          <VerdictDashboard
            lang={lang}
            copy={copy}
            isApproved={flow.isApproved}
            selectedFlag={flow.selectedFlag}
            onSelectFlag={flow.selectFlag}
          />
          <div className="layer-footer">
            {back('/check')}
            <Link to="/check/inspect" className="btn-primary">
              {copy.continueToInspectBtn}
              <ArrowRight size={16} />
            </Link>
          </div>
        </>
      )}

      {current === 'inspect' && (
        <>
          <DocumentInspector
            lang={lang}
            copy={copy}
            activeTab={flow.inspectorTab}
            onChangeTab={flow.setInspectorTab}
            isApproved={flow.isApproved}
            lcFixMode={flow.lcFixMode}
          />
          <div className="layer-footer">
            {back('/check/verdict')}
            <Link to="/check/approve" className="btn-primary">
              {copy.continueToFixesBtn}
              <ArrowRight size={16} />
            </Link>
          </div>
        </>
      )}

      {current === 'approve' && (
        <>
          <ApprovalGate
            copy={copy}
            ownerChecked={flow.ownerChecked}
            onToggleOwnerChecked={flow.setOwnerChecked}
            lcFixMode={flow.lcFixMode}
            onChangeLcFixMode={flow.setLcFixMode}
            isApproved={flow.isApproved}
            onApprove={flow.approve}
            onReset={flow.resetDemo}
          />
          <div className="layer-footer">
            {back('/check/inspect')}
            {flow.isApproved && (
              <Link to="/check/verdict" className="btn-secondary">
                {copy.steps.verdict.title}
                <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  );
};
