export const RESUME_PDF_URL = '/assets/Prabhuram_B_Resume.pdf';
export const RESUME_PDF_FILENAME = 'Prabhuram_B_Resume.pdf';

const PDF_SIGNATURE = [0x25, 0x50, 0x44, 0x46, 0x2d]; // %PDF-

export async function downloadResumePdf(): Promise<void> {
  const response = await fetch(RESUME_PDF_URL, {
    method: 'GET',
    credentials: 'include',
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error(`Unable to fetch resume (HTTP ${response.status}). Please try again.`);
  }

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/pdf')) {
    throw new Error(
      'Received an unexpected non-PDF response. Please refresh the preview or open the deployed site to download.'
    );
  }

  const arrayBuffer = await response.arrayBuffer();
  const headerBytes = new Uint8Array(arrayBuffer.slice(0, PDF_SIGNATURE.length));
  const isPdfHeader =
    headerBytes.length === PDF_SIGNATURE.length &&
    PDF_SIGNATURE.every((byte, idx) => headerBytes[idx] === byte);

  if (!isPdfHeader) {
    throw new Error('The downloaded file did not contain valid PDF bytes. Please try again.');
  }

  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  const objectUrl = URL.createObjectURL(blob);

  try {
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = RESUME_PDF_FILENAME;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  } finally {
    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 1000);
  }
}
