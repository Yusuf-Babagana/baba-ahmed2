import { VerifyForm } from '@/components/verification/verify-form';

export default function VerifyPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Verify Records</h1>
        <p className="text-gray-600 mt-2">
          Verify the authenticity of certificates and publications using blockchain technology
        </p>
      </div>
      
      <VerifyForm />
    </div>
  );
}