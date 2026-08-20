import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DiagnosticsView } from './views/DiagnosticsView';
import { HomeView } from './views/HomeView';
import { PlaygroundView } from './views/PlaygroundView';
import { ExplorerView } from './views/ExplorerView';
import { DataHubView } from './views/DataHubView';
import { SettingsView } from './views/SettingsView';

import { ExportReportModal } from './components/ExportReportModal';
import { RetrainSuiteModal } from './components/RetrainSuiteModal';
import { ModelSelectorModal } from './components/ModelSelectorModal';
import { CellInspectorModal } from './components/CellInspectorModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';

import { initialModels, initialMatrixCells, initialBenchmarks } from './data/initialData';
import { ActiveTab, ConfusionMatrixCellData, ModelVersion, ModelBenchmark } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('diagnostics');
  const [searchQuery, setSearchQuery] = useState('');

  // Models State
  const [models, setModels] = useState<ModelVersion[]>(initialModels);
  const [selectedModel, setSelectedModel] = useState<ModelVersion>(initialModels[0]);

  // Telemetry Data State
  const [matrixCells, setMatrixCells] = useState<ConfusionMatrixCellData[]>(initialMatrixCells);
  const [benchmarks] = useState<ModelBenchmark[]>(initialBenchmarks);

  // Modal States
  const [showExportReport, setShowExportReport] = useState(false);
  const [showRetrainSuite, setShowRetrainSuite] = useState(false);
  const [showModelSelector, setShowModelSelector] = useState(false);
  const [inspectCell, setInspectCell] = useState<ConfusionMatrixCellData | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);

  // Retrain Completion Handler
  const handleRetrainComplete = () => {
    // Boost accuracy and update telemetry metrics
    setMatrixCells((prev) =>
      prev.map((cell) => {
        if (cell.actualCategory === cell.predictedCategory) {
          return {
            ...cell,
            normalizedPercentage: Math.min(99.9, cell.normalizedPercentage + 0.5),
            rawCount: cell.rawCount + 100,
          };
        }
        return cell;
      })
    );
    setSelectedModel((prev) => ({
      ...prev,
      p99Latency: '11.1ms',
      epochDivergence: 0.0021,
      fraudAccuracy: '99.1%',
    }));
  };

  const handleFilterExplorerFromCell = (actual: string, predicted: string) => {
    setSearchQuery(actual);
    setActiveTab('explorer');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans relative">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedModelName={selectedModel.name}
        onOpenModelSelector={() => setShowModelSelector(true)}
        onOpenSettings={() => setActiveTab('settings')}
      />

      {/* Top Application Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenNotifications={() => setShowNotifications(true)}
      />

      {/* Main Content Workspace */}
      <main className="pl-[280px] pt-20 min-h-screen relative">
        <div className="p-10 max-w-[1440px] mx-auto">
          {activeTab === 'diagnostics' && (
            <DiagnosticsView
              selectedModelName={selectedModel.name}
              matrixCells={matrixCells}
              benchmarks={benchmarks}
              onSelectCell={(cell) => setInspectCell(cell)}
              onOpenExportReport={() => setShowExportReport(true)}
              onOpenRetrainSuite={() => setShowRetrainSuite(true)}
            />
          )}

          {activeTab === 'home' && (
            <HomeView
              models={models}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'playground' && (
            <PlaygroundView selectedModelName={selectedModel.name} />
          )}

          {activeTab === 'explorer' && (
            <ExplorerView searchQuery={searchQuery} />
          )}

          {activeTab === 'datahub' && (
            <DataHubView searchQuery={searchQuery} />
          )}

          {activeTab === 'settings' && <SettingsView />}
        </div>
      </main>

      {/* Modals & Overlays */}
      {showExportReport && (
        <ExportReportModal
          selectedModelName={selectedModel.name}
          onClose={() => setShowExportReport(false)}
        />
      )}

      {showRetrainSuite && (
        <RetrainSuiteModal
          selectedModelName={selectedModel.name}
          onClose={() => setShowRetrainSuite(false)}
          onRetrainComplete={handleRetrainComplete}
        />
      )}

      {showModelSelector && (
        <ModelSelectorModal
          models={models}
          selectedModelId={selectedModel.id}
          onSelectModel={(m) => setSelectedModel(m)}
          onClose={() => setShowModelSelector(false)}
        />
      )}

      {inspectCell && (
        <CellInspectorModal
          cell={inspectCell}
          onClose={() => setInspectCell(null)}
          onFilterExplorer={handleFilterExplorerFromCell}
        />
      )}

      {showNotifications && (
        <NotificationsDrawer onClose={() => setShowNotifications(false)} />
      )}
    </div>
  );
}
