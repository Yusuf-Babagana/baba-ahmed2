import { CertificateForm } from '@/components/forms/certificate-form';

export default function CertificatePage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Issue Academic Certificate</h1>
        <p className="text-gray-600 mt-2">
          Create a new academic certificate that will be permanently recorded on the blockchain
        </p>
      </div>
      
      <CertificateForm />
    </div>
  );
}