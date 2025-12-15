import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, ArrowRight, Check, Info } from 'lucide-react';
import { useAvatarStore } from '../store/avatarStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Toast } from '../components/ui/Toast';
import { Header } from '../components/layout/Header';

export const AvatarSelection: React.FC = () => {
  const { avatars, selectedAvatar, selectAvatar, uploadClothing } = useAvatarStore();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const navigate = useNavigate();

  const handleAvatarClick = (avatar: typeof avatars[0]) => {
    selectAvatar(avatar);
    setToast({ message: `${avatar.name} selected!`, type: 'success' });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setToast({ message: 'Please upload a valid image file', type: 'error' });
        return;
      }
      setUploadedFile(file);
      await uploadClothing(file);
      setToast({ message: 'Clothing uploaded successfully!', type: 'success' });
    }
  };

  const handleContinue = () => {
    if (!selectedAvatar) {
      setToast({ message: 'Please select an avatar', type: 'error' });
      return;
    }
    if (!uploadedFile) {
      setToast({ message: 'Please upload a clothing item', type: 'error' });
      return;
    }
    navigate('/virtual-tryon');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Instructional Guide Banner */}
          <div className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6 animate-fade-in">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <Info className="text-primary" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">How to Get Started</h3>
                <ol className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">1</span>
                    <span><strong className="text-foreground">Select an avatar</strong> by clicking on one of the models below</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">2</span>
                    <span><strong className="text-foreground">Upload your clothing</strong> image using the upload section</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">3</span>
                    <span><strong className="text-foreground">Click "Continue to Try-On"</strong> to see how the clothing looks on your chosen avatar</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>

          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl font-bold text-gradient mb-4">Choose Your Avatar</h1>
            <p className="text-muted-foreground text-lg">Select an avatar and upload your clothing to begin</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12 animate-slide-up">
            {avatars.map((avatar) => (
              <div
                key={avatar.id}
                className={`cursor-pointer transition-all duration-300 ${
                  selectedAvatar?.id === avatar.id
                    ? 'ring-4 ring-primary shadow-glow scale-105'
                    : 'hover:scale-102 hover:shadow-lg'
                }`}
                onClick={() => handleAvatarClick(avatar)}
              >
                <Card className="h-full">
                  <div className="aspect-[3/4] rounded-lg overflow-hidden mb-4 relative">
                    <img
                      src={avatar.imageUrl}
                      alt={avatar.name}
                      className="w-full h-full object-cover"
                    />
                    {selectedAvatar?.id === avatar.id && (
                      <div className="absolute top-3 right-3 bg-primary text-primary-foreground rounded-full p-2 shadow-lg">
                        <Check size={20} />
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{avatar.name}</h3>
                  <div className="flex gap-2 text-sm text-muted-foreground flex-wrap">
                    <span className="px-2 py-1 bg-muted rounded-md capitalize">{avatar.skinTone}</span>
                    <span className="px-2 py-1 bg-muted rounded-md capitalize">{avatar.hairstyle}</span>
                    <span className="px-2 py-1 bg-muted rounded-md capitalize">{avatar.bodyType}</span>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          <Card className="max-w-2xl mx-auto animate-scale-in">
            <h2 className="text-2xl font-bold text-foreground mb-6">Upload Clothing</h2>
            
            <div className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors">
              <input
                type="file"
                id="clothing-upload"
                className="hidden"
                accept="image/*"
                onChange={handleFileUpload}
              />
              <label htmlFor="clothing-upload" className="cursor-pointer">
                <Upload className="mx-auto mb-4 text-muted-foreground" size={48} />
                <p className="text-foreground font-medium mb-2">
                  {uploadedFile ? uploadedFile.name : 'Click to upload clothing image'}
                </p>
                <p className="text-sm text-muted-foreground">
                  PNG, JPG up to 10MB
                </p>
              </label>
            </div>

            {uploadedFile && (
              <div className="mt-6 p-4 bg-success/10 border border-success rounded-lg">
                <p className="text-success font-medium">✓ Clothing uploaded successfully</p>
              </div>
            )}

            <div className="mt-8 flex justify-end">
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                onClick={handleContinue}
                disabled={!selectedAvatar || !uploadedFile}
              >
                Continue to Try-On
              </Button>
            </div>
          </Card>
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
