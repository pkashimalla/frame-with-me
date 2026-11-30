'use client';

import { forceCancelJob } from '@frame-with-me/domain';

export default function JobsPage() {
  return (
    <main style={{ padding: 32 }}>
      <h1>Jobs</h1>
      <button
        type="button"
        onClick={() => {
          const reason = window.prompt('Force-cancel reason') ?? '';
          const r = forceCancelJob({
            jobId: 'job_demo',
            reason,
            nowIso: new Date().toISOString(),
          });
          alert(`Job ${r.jobStatus}; audit ${r.audit.action}`);
        }}
      >
        Force-cancel demo job
      </button>
    </main>
  );
}
