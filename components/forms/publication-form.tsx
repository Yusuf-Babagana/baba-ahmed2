"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { getBlockchain, PublicationData, Block } from '@/lib/blockchain';
import { FileText, Copy, Check } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface PublicationFormProps {
  onSuccess?: (block: Block) => void;
}

export function PublicationForm({ onSuccess }: PublicationFormProps) {
  const [formData, setFormData] = useState<PublicationData>({
    title: '',
    authors: '',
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
      const newBlock = blockchain.addPublication(formData);
      setResult(newBlock);
      setFormData({
        title: '',
        authors: '',
        department: '',
        year: '',
      });
      onSuccess?.(newBlock);
    } catch (error) {
      console.error('Failed to register publication:', error);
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

  const handleInputChange = (field: keyof PublicationData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-teal-600" />
            Register Research Publication
          </CardTitle>
          <CardDescription>
            Register a research publication that will be permanently recorded on the blockchain
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Publication Title</Label>
              <Textarea
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter the full title of the publication"
                required
                className="min-h-[80px]"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="authors">Author(s)</Label>
                <Input
                  id="authors"
                  value={formData.authors}
                  onChange={(e) => handleInputChange('authors', e.target.value)}
                  placeholder="e.g., Dr. John Smith, Prof. Jane Doe"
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
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Publication Year</Label>
              <Input
                id="year"
                value={formData.year}
                onChange={(e) => handleInputChange('year', e.target.value)}
                placeholder="e.g., 2024"
                required
              />
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Registering Publication...' : 'Register Publication'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Alert className="bg-green-50 border-green-200">
          <Check className="h-4 w-4 text-green-600" />
          <AlertDescription>
            <div className="space-y-3">
              <p className="font-semibold text-green-800">Publication Successfully Registered!</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white p-3 rounded border">
                  <div>
                    <p className="text-sm font-medium">Publication Hash (ID):</p>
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