import { UserIcon } from './icons';

export function ConversationCard() {
  return (
    <div
      className="conversation-card"
      role="img"
      aria-label="Example of a first conversation between a patient and their care coordinator"
    >
      <div className="conversation-head">
        <div>
          <span className="conversation-kicker">
            What a first conversation feels like
          </span>
          <strong>A real person, on your side</strong>
        </div>
        <span className="conversation-status">No records needed</span>
      </div>

      <div className="conversation-thread">
        <div className="thread-line">
          <span className="thread-who">You</span>
          <p>
            &ldquo;I&rsquo;d like to understand the hospital options before deciding
            anything.&rdquo;
          </p>
        </div>
        <div className="thread-line">
          <span className="thread-who">Your coordinator</span>
          <p>
            &ldquo;Of course. You don&rsquo;t need to share any medical records yet. I
            will put together a simple overview, and we can take it from there.&rdquo;
          </p>
        </div>
      </div>

      <div className="conversation-footer">
        <span className="avatar">
          <UserIcon />
        </span>
        <div>
          <strong>Your named coordinator</strong>
          <span>One person, start to finish</span>
        </div>
      </div>
    </div>
  );
}
