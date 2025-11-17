"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  Upload, 
  RefreshCw, 
  Trash2, 
  FileText, 
  AlertCircle,
  CheckCircle2,
  Database,
  Settings,
  Activity
} from 'lucide-react';
import { useDataV2, getCurrentDataSource, switchDataSource, debugDataContext } from '@/data/context/DataContextV2';
import type { ContentPack } from '@/domain/content';
import { safeValidateContentImport, createExportData } from '@/domain/content';

interface AdminStats {
  totalPacks: number;
  totalLessons: number;
  totalQuestions: number;
  totalUsers: number;
}

export function AdminPanelV2() {
  const adapter = useDataV2();
  const [contentPacks, setContentPacks] = useState<ContentPack[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentDataSource = getCurrentDataSource();

  useEffect(() => {
    loadData();
  }, [adapter]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [packs, systemStats] = await Promise.all([
        adapter.loadContentPacks(),
        adapter.getSystemStats()
      ]);
      setContentPacks(packs);
      setStats(systemStats);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? error.message : 'Error loading data' 
      });
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error' | 'info', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const handleExport = async () => {
    setIsProcessing(true);
    try {
      const packs = await adapter.exportContentPacks();
      const exportData = createExportData(packs);
      
      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: 'application/json'
      });
      
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ezsa-content-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      showMessage('success', `Exported ${packs.length} content pack(s)`);
    } catch (error) {
      showMessage('error', 'Export failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      // Validate import data
      const validationResult = safeValidateContentImport(data);
      if (!validationResult.success) {
        throw new Error(`Invalid import file: ${validationResult.error.message}`);
      }
      
      // Import the packs
      const result = await adapter.importContentPacks(validationResult.data.packs);
      
      if (result.success) {
        showMessage('success', result.message);
        await loadData(); // Reload data
      } else {
        showMessage('error', result.message);
      }
    } catch (error) {
      showMessage('error', error instanceof Error ? error.message : 'Import failed');
    } finally {
      setIsProcessing(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleResetDemo = async () => {
    if (!confirm('Are you sure you want to reset all demo data? This cannot be undone.')) {
      return;
    }

    setIsProcessing(true);
    try {
      await adapter.resetDemo();
      showMessage('success', 'Demo data has been reset');
      await loadData(); // Reload data
    } catch (error) {
      showMessage('error', 'Failed to reset demo data');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClearAll = async () => {
    if (!confirm('⚠️ DANGER: This will delete ALL data permanently. Are you absolutely sure?')) {
      return;
    }
    
    if (!confirm('Last chance! This will delete everything. Type CONFIRM in the next dialog.')) {
      return;
    }
    
    const confirmation = prompt('Type CONFIRM to proceed:');
    if (confirmation !== 'CONFIRM') {
      showMessage('info', 'Operation cancelled');
      return;
    }

    setIsProcessing(true);
    try {
      await adapter.clearAllData();
      showMessage('success', 'All data has been cleared');
      await loadData(); // Reload data
    } catch (error) {
      showMessage('error', 'Failed to clear data');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-slate-200 rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-slate-200 rounded animate-pulse"></div>
          ))}
        </div>
        <div className="h-40 bg-slate-200 rounded animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Panel</h1>
          <p className="text-muted-foreground">
            Data source: <span className="font-mono text-sm bg-slate-100 px-2 py-1 rounded">{currentDataSource}</span>
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => switchDataSource(currentDataSource === 'local' ? 'api' : 'local')}
            className="text-xs"
          >
            <Database className="w-4 h-4 mr-2" />
            Switch to {currentDataSource === 'local' ? 'API' : 'Local'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={debugDataContext}
            className="text-xs"
          >
            <Settings className="w-4 h-4 mr-2" />
            Debug
          </Button>
        </div>
      </div>

      {/* Message */}
      {message && (
        <Card className={`p-4 ${
          message.type === 'success' ? 'bg-green-50 border-green-200' :
          message.type === 'error' ? 'bg-red-50 border-red-200' :
          'bg-blue-50 border-blue-200'
        }`}>
          <div className="flex items-center gap-2">
            {message.type === 'success' && <CheckCircle2 className="w-5 h-5 text-green-600" />}
            {message.type === 'error' && <AlertCircle className="w-5 h-5 text-red-600" />}
            {message.type === 'info' && <AlertCircle className="w-5 h-5 text-blue-600" />}
            <span className={`text-sm font-medium ${
              message.type === 'success' ? 'text-green-800' :
              message.type === 'error' ? 'text-red-800' :
              'text-blue-800'
            }`}>
              {message.text}
            </span>
          </div>
        </Card>
      )}

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-green/10 rounded-lg">
                <FileText className="w-5 h-5 text-brand-green" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Content Packs</p>
                <p className="text-2xl font-bold">{stats.totalPacks}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-turquoise/10 rounded-lg">
                <Activity className="w-5 h-5 text-brand-turquoise" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Lessons</p>
                <p className="text-2xl font-bold">{stats.totalLessons}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-blue/10 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-brand-blue" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Questions</p>
                <p className="text-2xl font-bold">{stats.totalQuestions}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">
                <Database className="w-5 h-5 text-slate-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Users</p>
                <p className="text-2xl font-bold">{stats.totalUsers}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Actions */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Content Management</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            onClick={handleExport}
            disabled={isProcessing}
            className="w-full"
          >
            <Download className="w-4 h-4 mr-2" />
            Export JSON
          </Button>
          
          <div className="relative">
            <Button
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              variant="outline"
              className="w-full"
            >
              <Upload className="w-4 h-4 mr-2" />
              Import JSON
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>
          
          <Button
            onClick={handleResetDemo}
            disabled={isProcessing}
            variant="outline"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset Demo
          </Button>
          
          <Button
            onClick={handleClearAll}
            disabled={isProcessing}
            variant="destructive"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        </div>
      </Card>

      {/* Content Packs List */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Content Packs</h2>
        {contentPacks.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No content packs found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {contentPacks.map((pack) => (
              <div key={pack.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{pack.name}</h3>
                    <p className="text-sm text-muted-foreground">{pack.description}</p>
                  </div>
                  <div className="text-right text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        pack.status === 'PUBLISHED' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {pack.status}
                      </span>
                      <span className="text-muted-foreground">v{pack.version}</span>
                    </div>
                    <p className="text-muted-foreground">
                      {pack.lessons.length} lessons • {pack.lessons.reduce((acc, l) => acc + l.questions.length, 0)} questions
                    </p>
                    <p className="text-muted-foreground">
                      Updated: {formatDate(pack.updatedAt)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}