
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { OwnersList } from './pages/OwnersList';
import { OwnerDetail } from './pages/OwnerDetail';
import { CalendarPage } from './pages/CalendarPage';
import { UploadPage } from './pages/UploadPage';
import { SettingsPage } from './pages/SettingsPage';
import { OwnerFormModal, CallModal, AppointmentModal } from './components/Modals';
import { ViewState, Owner, ModalState, ModalType } from './types';
import { MOCK_OWNERS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [selectedOwnerId, setSelectedOwnerId] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>({ type: null });

  const navigateToOwner = (id: string) => {
    setSelectedOwnerId(id);
    setCurrentView('OWNER_DETAIL');
  };

  const openModal = (type: ModalType, owner?: Owner) => {
    setModal({ type, owner });
  };

  const closeModal = () => setModal({ type: null });

  const renderContent = () => {
    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard onNavigateToOwner={navigateToOwner} onOpenModal={openModal} />;
      case 'OWNERS_LIST':
        return <OwnersList onSelectOwner={navigateToOwner} onOpenModal={openModal} />;
      case 'OWNER_DETAIL':
        const owner = MOCK_OWNERS.find(o => o.id === selectedOwnerId);
        return owner ? (
          <OwnerDetail 
            owner={owner} 
            onBack={() => setCurrentView('OWNERS_LIST')} 
            onOpenModal={openModal} 
          />
        ) : <Dashboard onNavigateToOwner={navigateToOwner} onOpenModal={openModal} />;
      case 'CALENDAR':
        return <CalendarPage />;
      case 'UPLOAD':
        return <UploadPage onCompleteNavigation={(view) => setCurrentView(view)} />;
      case 'SETTINGS':
        return <SettingsPage />;
      default:
        return <Dashboard onNavigateToOwner={navigateToOwner} onOpenModal={openModal} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeView={currentView} onViewChange={(v) => {
        setCurrentView(v);
        if (v !== 'OWNER_DETAIL') setSelectedOwnerId(null);
      }} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header username="Agente Pro" />
        <main className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 lg:p-8">
          {renderContent()}
        </main>
      </div>

      {/* Modali Globali */}
      <OwnerFormModal 
        isOpen={modal.type === 'ADD_OWNER' || modal.type === 'EDIT_OWNER'} 
        onClose={closeModal} 
        owner={modal.owner} 
      />
      <CallModal 
        isOpen={modal.type === 'CALL_OWNER' || modal.type === 'BULK_CALL'} 
        onClose={closeModal} 
        owner={modal.owner} 
      />
      <AppointmentModal 
        isOpen={modal.type === 'ADD_APPOINTMENT'} 
        onClose={closeModal} 
        owner={modal.owner} 
      />
    </div>
  );
};

export default App;
