"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getBlockchain, CertificateData, PublicationData, Block } from '@/lib/blockchain';
import { Search, CheckCircle, XCircle, Hash } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function VerifyForm() {
  const [hashInput, setHashInput] = useState('');
  const [certificateData, setCertificateData] = useState<CertificateData>({
    studentName: '',
    degree: '',
    department: '',
    year: '',
  });
  const [publicationData, setPublicationData] = useState<PublicationData>({
    title: '',
    authors: '',
    department: '',
    year: '',
  });
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean;
    block?: Block;
    message: string;
  } | null>(null);

  const verifyByHash = async () => {
    setIsVerifying(true);
    try {
      const blockchain = getBlockchain();
      const block = blockchain.verifyByHash(hashInput.trim());
      
      if (block) {
        setVerificationResult({
          success: true,
          block,
          message: 'Authentic record verified on blockchain!'
        });
      } else {
        setVerificationResult({
          success: false,
          message: 'No matching record found. This may indicate tampering or an invalid hash.'
        });
      }
    } catch (error) {
      setVerificationResult({
        success: false,
        message: 'Error occurred during verification.'
      });
    } finally {
      setIsVerifying(false);
    }
  };

  const verifyByData = async (type: 'certificate' | 'publication') => {
    setIsVerifying(true);
    try {
      const blockchain = getBlockchain();
      const data = type === 'certificate' ? certificateData : publicationData;
      const block = blockchain.verifyByData(type, data);
      
      if (block) {
        setVerificationResult({
          success: true,
          block,
          message: 'Authentic record verified on blockchain!'
        });
      } else {
        setVerificationResult({
          success: false,
          message: 'No matching record found. Please check the details or this record may not exist.'
        });
      }
    } catch (error) {
      setVerificationResult({
        success: false,
        message: 'Error occurred during verification.'
      });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-blue-600" />
            Verify Certificate or Publication
          </CardTitle>
          <CardDescription>
            Verify the authenticity of certificates and publications by hash ID or by entering the original details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="hash" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="hash">By Hash ID</TabsTrigger>
              <TabsTrigger value="certificate">By Certificate Details</TabsTrigger>
              <TabsTrigger value="publication">By Publication Details</TabsTrigger>
            </TabsList>
            
            <TabsContent value="hash" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hash">Certificate/Publication Hash ID</Label>
                <Input
                  id="hash"
                  value={hashInput}
                  onChange={(e) => setHashInput(e.target.value)}
                  placeholder="Enter the hash ID (e.g., 0x12345678)"
                />
              </div>
              <Button onClick={verifyByHash} disabled={isVerifying || !hashInput.trim()}>
                <Hash className="h-4 w-4 mr-2" />
                {isVerifying ? 'Verifying...' : 'Verify by Hash'}
              </Button>
            </TabsContent>
            
            <TabsContent value="certificate" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cert-student">Student Name</Label>
                  <Input
                    id="cert-student"
                    value={certificateData.studentName}
                    onChange={(e) => setCertificateData(prev => ({ ...prev, studentName: e.target.value }))}
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cert-degree">Degree / Course</Label>
                  <Input
                    id="cert-degree"
                    value={certificateData.degree}
                    onChange={(e) => setCertificateData(prev => ({ ...prev, degree: e.target.value }))}
                    placeholder="e.g., Bachelor of Science"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cert-dept">Department</Label>
                  <Input
                    id="cert-dept"
                    value={certificateData.department}
                    onChange={(e) => setCertificateData(prev => ({ ...prev, department: e.target.value }))}
                    placeholder="e.g., Computer Science"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cert-year">Year of Graduation</Label>
                  <Input
                    id="cert-year"
                    value={certificateData.year}
                    onChange={(e) => setCertificateData(prev => ({ ...prev, year: e.target.value }))}
                    placeholder="e.g., 2024"
                  />
                </div>
              </div>
              <Button onClick={() => verifyByData('certificate')} disabled={isVerifying}>
                {isVerifying ? 'Verifying...' : 'Verify Certificate'}
              </Button>
            </TabsContent>
            
            <TabsContent value="publication" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pub-title">Publication Title</Label>
                <Textarea
                  id="pub-title"
                  value={publicationData.title}
                  onChange={(e) => setPublicationData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter the full title"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pub-authors">Author(s)</Label>
                  <Input
                    id="pub-authors"
                    value={publicationData.authors}
                    onChange={(e) => setPublicationData(prev => ({ ...prev, authors: e.target.value }))}
                    placeholder="e.g., Dr. John Smith, Prof. Jane Doe"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pub-dept">Department</Label>
                  <Input
                    id="pub-dept"
                    value={publicationData.department}
                    onChange={(e) => setPublicationData(prev => ({ ...prev, department: e.target.value }))}
                    placeholder="e.g., Computer Science"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="pub-year">Publication Year</Label>
                <Input
                  id="pub-year"
                  value={publicationData.year}
                  onChange={(e) => setPublicationData(prev => ({ ...prev, year: e.target.value }))}
                  placeholder="e.g., 2024"
                />
              </div>
              <Button onClick={() => verifyByData('publication')} disabled={isVerifying}>
                {isVerifying ? 'Verifying...' : 'Verify Publication'}
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {verificationResult && (
        <Alert className={verificationResult.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}>
          {verificationResult.success ? (
            <CheckCircle className="h-4 w-4 text-green-600" />
          ) : (
            <XCircle className="h-4 w-4 text-red-600" />
          )}
          <AlertDescription>
            <div className="space-y-3">
              <p className={`font-semibold ${verificationResult.success ? 'text-green-800' : 'text-red-800'}`}>
                {verificationResult.message}
              </p>
              {verificationResult.block && (
                <div className="bg-white p-3 rounded border space-y-2">
                  <p className="text-sm font-medium">Verified Block Details:</p>
                  <div className="text-xs text-gray-600 space-y-1">
                    <p>Block #{verificationResult.block.index}</p>
                    <p>Hash: {verificationResult.block.hash}</p>
                    <p>Type: {verificationResult.block.type}</p>
                    <p>Timestamp: {new Date(verificationResult.block.timestamp).toLocaleString()}</p>
                  </div>
                  <div className="mt-2 p-2 bg-gray-50 rounded">
                    <p className="text-sm font-medium">Record Data:</p>
                    <pre className="text-xs text-gray-600 mt-1">
                      {JSON.stringify(verificationResult.block.data, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}