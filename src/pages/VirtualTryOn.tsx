import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ZoomIn, ZoomOut, RotateCw, Save, Share2, Settings } from 'lucide-react';
import { useAvatarStore } from '../store/avatarStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Toast } from '../components/ui/Toast';
import { Header } from '../components/layout/Header';

export const VirtualTryOn: React.FC = () => {
  const { selectedAvatar, uploadedClothing, saveOutfit } = useAvatarStore();
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [outfitName, setOutfitName] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const navigate = useNavigate();

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 10, 200));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 10, 50));
  const handleRotate = () => setRotation(prev => (prev + 90) % 360);

  const handleSave = () => {
    if (!outfitName.trim()) {
      setToast({ message: 'Please enter an outfit name', type: 'error' });
      return;
    }
    saveOutfit(outfitName);
    setToast({ message: 'Outfit saved successfully!', type: 'success' });
    setOutfitName('');
  };

  const handleShare = () => {
    setToast({ message: 'Share link copied to clipboard!', type: 'success' });
  };

  if (!selectedAvatar) {
    navigate('/avatar-selection');
    return null;
  }

  const latestClothing = uploadedClothing[uploadedClothing.length - 1];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Preview */}
          <div className="lg:col-span-2">
            <Card className="p-0 overflow-hidden">
              <div className="bg-gradient-to-br from-muted/50 to-muted/20 p-8 min-h-[600px] flex items-center justify-center relative">
                <div
                  className="relative transition-all duration-300"
                  style={{
                    transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                  }}
                >
                  <img
                    src={selectedAvatar.imageUrl}
                    alt={selectedAvatar.name}
                    className="max-h-[500px] rounded-lg shadow-2xl"
                  />
                  {latestClothing && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-80">
                      <img
                        src={latestClothing.imageUrl}
                        alt={latestClothing.name}
                        className="max-h-[300px] object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* Controls Overlay */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 glass-effect px-4 py-3 rounded-full">
                  <Button variant="ghost" size="sm" onClick={handleZoomOut}>
                    <ZoomOut size={20} />
                  </Button>
                  <span className="px-3 py-1 text-sm font-medium">{zoom}%</span>
                  <Button variant="ghost" size="sm" onClick={handleZoomIn}>
                    <ZoomIn size={20} />
                  </Button>
                  <div className="w-px bg-border mx-2" />
                  <Button variant="ghost" size="sm" onClick={handleRotate}>
                    <RotateCw size={20} />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Avatar Info */}
            <Card>
              <h3 className="text-xl font-bold text-foreground mb-4">Current Avatar</h3>
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={selectedAvatar.imageUrl}
                  alt={selectedAvatar.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{selectedAvatar.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {selectedAvatar.bodyType} • {selectedAvatar.skinTone}
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                icon={Settings}
                onClick={() => setShowPersonalization(!showPersonalization)}
              >
                Personalize
              </Button>
            </Card>

            {/* Personalization */}
            {showPersonalization && (
              <Card className="animate-scale-in">
                <h3 className="text-lg font-bold text-foreground mb-4">Personalization</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Skin Tone
                    </label>
                    <div className="flex gap-2">
                      {['light', 'medium', 'dark'].map((tone) => (
                        <button
                          key={tone}
                          className="flex-1 px-3 py-2 rounded-lg border border-border hover:border-primary transition-colors capitalize text-sm"
                        >
                          {tone}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Background
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['studio', 'outdoor', 'urban', 'minimal'].map((bg) => (
                        <button
                          key={bg}
                          className="px-3 py-2 rounded-lg border border-border hover:border-primary transition-colors capitalize text-sm"
                        >
                          {bg}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Save Outfit */}
            <Card>
              <h3 className="text-lg font-bold text-foreground mb-4">Save This Look</h3>
              <input
                type="text"
                placeholder="Enter outfit name"
                value={outfitName}
                onChange={(e) => setOutfitName(e.target.value)}
                className="w-full px-4 py-2 bg-background border border-input rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <div className="flex gap-2">
                <Button variant="primary" className="flex-1" icon={Save} onClick={handleSave}>
                  Save
                </Button>
                <Button variant="outline" className="flex-1" icon={Share2} onClick={handleShare}>
                  Share
                </Button>
              </div>
            </Card>

            {/* Uploaded Clothing */}
            <Card>
              <h3 className="text-lg font-bold text-foreground mb-4">Your Clothing</h3>
              <div className="grid grid-cols-2 gap-3">
                {uploadedClothing.slice(-4).map((item) => (
                  <div
                    key={item.id}
                    className="aspect-square rounded-lg overflow-hidden border border-border hover:border-primary transition-colors cursor-pointer"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};
