import { PublicationForm } from '@/components/forms/publication-form';

export default function PublicationPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Register Research Publication</h1>
        <p className="text-gray-600 mt-2">
          Register a research publication that will be permanently recorded on the blockchain
        </p>
      </div>
      
      <PublicationForm />
    </div>
  );
}