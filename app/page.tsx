"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatsCard } from '@/components/ui/stats-card';
import { getBlockchain } from '@/lib/blockchain';
import { GraduationCap, FileText, Blocks, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const [stats, setStats] = useState({
    certificates: 0,
    publications: 0,
    totalBlocks: 0,
    isValid: true
  });

  useEffect(() => {
    const blockchain = getBlockchain();
    setStats(blockchain.getStats());
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">AcadChain Demo</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Demonstrate blockchain technology for academic certificate and research publication verification
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Certificates Issued"
          value={stats.certificates}
          description="Academic certificates on blockchain"
          icon={GraduationCap}
        />
        <StatsCard
          title="Publications Registered"
          value={stats.publications}
          description="Research publications verified"
          icon={FileText}
        />
        <StatsCard
          title="Total Blocks"
          value={stats.totalBlocks}
          description="Including genesis block"
          icon={Blocks}
        />
        <StatsCard
          title="Chain Status"
          value={stats.isValid ? "Valid" : "Invalid"}
          description="Blockchain integrity check"
          icon={Shield}
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Choose an action to demonstrate blockchain functionality
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/certificate">
              <Button className="w-full h-20 flex flex-col gap-2" variant="outline">
                <GraduationCap className="h-6 w-6" />
                <span>Issue Certificate</span>
              </Button>
            </Link>
            <Link href="/publication">
              <Button className="w-full h-20 flex flex-col gap-2" variant="outline">
                <FileText className="h-6 w-6" />
                <span>Issue Publication</span>
              </Button>
            </Link>
            <Link href="/verify">
              <Button className="w-full h-20 flex flex-col gap-2" variant="outline">
                <Shield className="h-6 w-6" />
                <span>Verify Records</span>
              </Button>
            </Link>
            <Link href="/explorer">
              <Button className="w-full h-20 flex flex-col gap-2" variant="outline">
                <Blocks className="h-6 w-6" />
                <span>View Blockchain</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Demo Flow Guide */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Demo Flow for Professors</CardTitle>
          <CardDescription className="text-blue-700">
            Follow this workflow to demonstrate blockchain verification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Issue a Certificate</h3>
                <p className="text-sm text-gray-600">Create a new academic certificate that gets stored as a blockchain block</p>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Register a Publication</h3>
                <p className="text-sm text-gray-600">Add a research publication to the blockchain for authenticity</p>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Explore the Blockchain</h3>
                <p className="text-sm text-gray-600">Visualize how blocks are connected and see the chain structure</p>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-white rounded-lg border">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Verify Records</h3>
                <p className="text-sm text-gray-600">Test verification using hashes or original data to prove authenticity</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}