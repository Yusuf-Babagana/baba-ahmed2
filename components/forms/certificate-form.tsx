"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getBlockchain, CertificateData, Block } from '@/lib/blockchain';
import { GraduationCap, Copy, Check } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface CertificateFormProps {
  onSuccess?: (block: Block) => void;
}

export function CertificateForm({ onSuccess }: CertificateFormProps) {
  const [formData, setFormData] = useState<CertificateData>({
    studentName: '',
    degree: '',
    department: '',
    year: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<Block | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const blockchain = getBlockchain();
      const newBlock = blockchain.addCertificate(formData);
      setResult(newBlock);
      setFormData({
        studentName: '',
        degree: '',
        department: '',
        year: '',
      });
      onSuccess?.(newBlock);
    } catch (error) {
      console.error('Failed to issue certificate:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleInputChange = (field: keyof CertificateData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-blue-600" />
            Issue Academic Certificate
          </CardTitle>
          <CardDescription>
            Create a new certificate that will be permanently recorded on the blockchain
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="studentName">Student Name</Label>
                <Input
                  id="studentName"
                  value={formData.studentName}
                  onChange={(e) => handleInputChange('studentName', e.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="degree">Degree / Course</Label>
                <Input
                  id="degree"
                  value={formData.degree}
                  onChange={(e) => handleInputChange('degree', e.target.value)}
                  placeholder="e.g., Bachelor of Science"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  value={formData.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                  placeholder="e.g., Computer Science"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year">Year of Graduation</Label>
                <Input
                  id="year"
                  value={formData.year}
                  onChange={(e) => handleInputChange('year', e.target.value)}
                  placeholder="e.g., 2024"
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Issuing Certificate...' : 'Issue Certificate'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Alert className="bg-green-50 border-green-200">
          <Check className="h-4 w-4 text-green-600" />
          <AlertDescription>
            <div className="space-y-3">
              <p className="font-semibold text-green-800">Certificate Successfully Issued!</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white p-3 rounded border">
                  <div>
                    <p className="text-sm font-medium">Certificate Hash (ID):</p>
                    <p className="text-xs text-gray-600 break-all">{result.hash}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(result.hash)}
                    className="ml-2"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
                <div className="bg-white p-3 rounded border">
                  <p className="text-sm font-medium">Block Details:</p>
                  <p className="text-xs text-gray-600">Block #{result.index}</p>
                  <p className="text-xs text-gray-600">Timestamp: {new Date(result.timestamp).toLocaleString()}</p>
                </div>
              </div>
            </div>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}