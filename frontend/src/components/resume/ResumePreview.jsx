import { forwardRef } from 'react';
import { generateHTML } from '../../lib/resumeUtils';

/**
 * Resume Preview Component
 * Renders ATS-friendly HTML preview of resume
 */
const ResumePreview = forwardRef(({ data, template = 'minimal' }, ref) => {
  const html = generateHTML(data, template);

  return (
    <div
      ref={ref}
      className="resume-preview bg-white"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

ResumePreview.displayName = 'ResumePreview';

export default ResumePreview;
