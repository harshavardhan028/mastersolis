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
      className="resume-preview"
      dangerouslySetInnerHTML={{ __html: html }}
      style={{
        backgroundColor: 'white',
        minHeight: '11in',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
      }}
    />
  );
});

ResumePreview.displayName = 'ResumePreview';

export default ResumePreview;
