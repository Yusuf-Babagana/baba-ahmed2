import { BlockchainExplorer } from '@/components/explorer/blockchain-explorer';

export default function ExplorerPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Blockchain Explorer</h1>
        <p className="text-gray-600 mt-2">
          Visualize the complete blockchain showing how blocks are linked together securely
        </p>
      </div>
      
      <BlockchainExplorer />
    </div>
  );
}