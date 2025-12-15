import React from 'react';
import { User, Mail, Calendar, Trash2 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAvatarStore } from '../store/avatarStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Header } from '../components/layout/Header';

export const Profile: React.FC = () => {
  const { user } = useAuthStore();
  const { savedOutfits, uploadedClothing } = useAvatarStore();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gradient mb-8">My Profile</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Info */}
            <div className="lg:col-span-1">
              <Card>
                <div className="text-center mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-primary mx-auto mb-4 flex items-center justify-center">
                    {user?.profilePicture ? (
                      <img
                        src={user.profilePicture}
                        alt={user.username}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <User className="text-white" size={40} />
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{user?.username}</h2>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Mail size={18} />
                    <span className="text-sm">{user?.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar size={18} />
                    <span className="text-sm">
                      Joined {new Date(user?.createdAt || '').toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-primary">{savedOutfits.length}</p>
                      <p className="text-sm text-muted-foreground">Saved Outfits</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-secondary">{uploadedClothing.length}</p>
                      <p className="text-sm text-muted-foreground">Clothing Items</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Saved Outfits */}
            <div className="lg:col-span-2">
              <Card>
                <h2 className="text-2xl font-bold text-foreground mb-6">Saved Outfits</h2>
                
                {savedOutfits.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground mb-4">No saved outfits yet</p>
                    <Button variant="primary">Create Your First Look</Button>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {savedOutfits.map((outfit) => (
                      <div
                        key={outfit.id}
                        className="border border-border rounded-lg p-4 hover:border-primary transition-colors"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-foreground">{outfit.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {new Date(outfit.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Button variant="ghost" size="sm">
                            <Trash2 size={16} className="text-destructive" />
                          </Button>
                        </div>
                        <div className="aspect-video bg-muted rounded-lg mb-3" />
                        <Button variant="outline" size="sm" className="w-full">
                          View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              {/* Uploaded Clothing */}
              <Card className="mt-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">My Clothing</h2>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                  {uploadedClothing.map((item) => (
                    <div
                      key={item.id}
                      className="aspect-square rounded-lg overflow-hidden border border-border hover:border-primary transition-colors cursor-pointer group relative"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <p className="text-white text-sm font-medium px-2 text-center">
                          {item.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
