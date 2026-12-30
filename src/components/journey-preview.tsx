import { CheckIcon, FileIcon, UserIcon } from './icons';

export function JourneyPreview() {
  return (
    <div
      className="journey-card"
      role="img"
      aria-label="Product preview of a patient's care journey showing the next step and named coordinator"
    >
      <div className="journey-card-head">
        <div>
          <h3>Your case file</h3>
          <p>A clear record of every step</p>
        </div>
        <span className="journey-status">In progress</span>
      </div>

      <div className="journey-next">
        <span>Your next step</span>
        <strong>Review your hospital options</strong>
        <p>Two hospitals have shared estimates. No decision needed today.</p>
      </div>

      <div className="journey-steps">
        <div className="journey-line">
          <span className="journey-dot" data-state="done">
            <CheckIcon />
          </span>
          <div>
            <strong>Conversation started</strong>
            <span>Your questions were received</span>
          </div>
        </div>
        <div className="journey-line">
          <span className="journey-dot" data-state="done">
            <CheckIcon />
          </span>
          <div>
            <strong>Consent recorded</strong>
            <span>You chose what could be shared</span>
          </div>
        </div>
        <div className="journey-line">
          <span className="journey-dot" data-state="current">
            3
          </span>
          <div>
            <strong>Hospital options</strong>
            <span>Estimates ready for you to review</span>
          </div>
        </div>
        <div className="journey-line">
          <span className="journey-dot">4</span>
          <div>
            <strong>Travel plan</strong>
            <span>We will organise this together</span>
          </div>
        </div>
      </div>

      <div className="journey-coordinator">
        <span className="avatar">
          <UserIcon />
        </span>
        <div>
          <strong>Your named coordinator</strong>
          <span>One person, start to finish</span>
        </div>
      </div>

      <div className="journey-docs">
        <FileIcon />
        Your documents are shared only with people you approve.
      </div>
    </div>
  );
}
