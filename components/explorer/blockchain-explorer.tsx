"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getBlockchain, Block } from '@/lib/blockchain';
import { Blocks, GraduationCap, FileText, ArrowRight, Shield } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function BlockchainExplorer() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [isValid, setIsValid] = useState(true);

  useEffect(() => {
    const blockchain = getBlockchain();
    setBlocks(blockchain.getChain());
    setIsValid(blockchain.isChainValid());
  }, []);

  const formatHash = (hash: string) => {
    return `${hash.substring(0, 10)}...${hash.substring(hash.length - 6)}`;
  };

  const getBlockIcon = (type: string) => {
    return type === 'certificate' ? GraduationCap : FileText;
  };

  const getBlockColor = (type: string) => {
    return type === 'certificate' ? 'bg-blue-50 border-blue-200' : 'bg-teal-50 border-teal-200';
  };

  const getDataSummary = (block: Block) => {
    if (block.type === 'certificate') {
      const data = block.data as any;
      return `${data.studentName} - ${data.degree}`;
    } else {
      const data = block.data as any;
      return `${data.title.substring(0, 50)}...`;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Blocks className="h-5 w-5 text-blue-600" />
            Blockchain Explorer
          </CardTitle>
          <CardDescription>
            Visualize the complete blockchain showing how blocks are linked together
          </CardDescription>
        </CardHeader>
      </Card>

      <Alert className={isValid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}>
        <Shield className={`h-4 w-4 ${isValid ? 'text-green-600' : 'text-red-600'}`} />
        <AlertDescription>
          <span className={`font-semibold ${isValid ? 'text-green-800' : 'text-red-800'}`}>
            Blockchain Status: {isValid ? 'Valid & Secure' : 'Invalid - Possible Tampering Detected'}
          </span>
          <br />
          <span className="text-sm text-gray-600">
            {isValid 
              ? 'All blocks are properly linked and hashes are valid.'
              : 'The blockchain integrity has been compromised. Some blocks may have been tampered with.'}
          </span>
        </AlertDescription>
      </Alert>

      <div className="space-y-4">
        {blocks.map((block, index) => {
          const Icon = getBlockIcon(block.type);
          const isGenesis = block.index === 0;
          
          return (
            <div key={block.hash} className="relative">
              <Card className={`${getBlockColor(block.type)} transition-all duration-200 hover:shadow-md`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-5 w-5 text-gray-600" />
                      <CardTitle className="text-lg">
                        Block #{block.index} {isGenesis && '(Genesis)'}
                      </CardTitle>
                      <Badge variant={block.type === 'certificate' ? 'default' : 'secondary'}>
                        {block.type}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(block.timestamp).toLocaleString()}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-gray-700">Block Hash:</p>
                      <p className="text-gray-600 font-mono text-xs break-all">{formatHash(block.hash)}</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700">Previous Hash:</p>
                      <p className="text-gray-600 font-mono text-xs break-all">
                        {block.previousHash === '0' ? 'Genesis Block' : formatHash(block.previousHash)}
                      </p>
                    </div>
                  </div>
                  
                  {!isGenesis && (
                    <div className="bg-white p-3 rounded border">
                      <p className="font-medium text-gray-700 text-sm mb-2">Record Data:</p>
                      <p className="text-gray-600 text-sm">{getDataSummary(block)}</p>
                    </div>
                  )}
                  
                  {isGenesis && (
                    <div className="bg-blue-100 p-3 rounded border border-blue-200">
                      <p className="text-blue-800 text-sm font-medium">
                        🔗 This is the Genesis Block - the foundation of the blockchain
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              {index < blocks.length - 1 && (
                <div className="flex justify-center my-2">
                  <ArrowRight className="h-6 w-6 text-gray-400" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {blocks.length === 1 && (
        <Card className="bg-gray-50 border-gray-200">
          <CardContent className="pt-6">
            <div className="text-center text-gray-600">
              <Blocks className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <p className="text-lg font-medium mb-2">Only Genesis Block Present</p>
              <p className="text-sm">
                Start issuing certificates or publications to see the blockchain grow!
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}