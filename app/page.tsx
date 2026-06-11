'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Tv, 
  Search, 
  Calendar, 
  Info, 
  Play, 
  Volume2, 
  Settings, 
  Maximize2,
  ChevronRight,
  Zap,
  Clock,
  LogOut,
  User as UserIcon,
  Heart,
  HeartOff
} from 'lucide-react';
import { CHANNELS, Channel } from '@/lib/channels';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/components/auth-provider';
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signOut, 
  syncUserToFirestore, 
  db, 
  handleFirestoreError, 
  OperationType 
} from '@/lib/firebase';
import { doc, onSnapshot, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import Image from 'next/image';
import { VideoPlayer } from '@/components/video-player';

export default function TVCON() {
  const { user, loading } = useAuth();
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(CHANNELS.length > 0 ? CHANNELS[0] : null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'favorites'>('all');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [favorites, setFavorites] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLElement>(null);

  const scrollToGuide = () => {
    if (guideRef.current) {
      guideRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChannelSelect = (channel: Channel) => {
    setSelectedChannel(channel);
    // Removed automatic scrollIntoView to keep player fixed as per user request
  };

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        await syncUserToFirestore(result.user);
      }
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const mountTimer = setTimeout(() => setMounted(true), 0);
    return () => {
      clearInterval(timer);
      clearTimeout(mountTimer);
    };
  }, []);

  // Listen for user favorites
  useEffect(() => {
    if (!user) return;

    const path = `users/${user.uid}`;
    const unsubscribe = onSnapshot(doc(db, 'users', user.uid), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setFavorites(data.favoriteChannels || []);
      } else {
        setFavorites([]);
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    });

    return () => unsubscribe();
  }, [user]);

  const toggleFavorite = async (channelId: string) => {
    if (!user) {
      handleLogin();
      return;
    }

    const isFavorite = favorites.includes(channelId);
    const path = `users/${user.uid}`;
    
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, {
        favoriteChannels: isFavorite ? arrayRemove(channelId) : arrayUnion(channelId)
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const userFavorites = user ? favorites : [];
  const isFavorite = (id: string) => userFavorites.includes(id);

  const filteredChannels = CHANNELS.filter(channel => {
    const matchesSearch = channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      channel.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (channel.country && channel.country.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (activeFilter === 'favorites') {
      return matchesSearch && isFavorite(channel.id);
    }
    return matchesSearch;
  });

  const groupedChannels = filteredChannels.reduce((acc, channel) => {
    const group = channel.country || 'Otros';
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(channel);
    return acc;
  }, {} as Record<string, Channel[]>);

  return (
    <main className="h-dvh flex flex-col bg-space-black text-white selection:bg-neon-cyan selection:text-space-black overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-white/10 glass flex items-center justify-between px-6 shrink-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-neon-cyan flex items-center justify-center neon-border animate-pulse-neon">
            <Tv className="text-space-black w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tighter neon-text">TVCON</h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <button onClick={() => { setActiveFilter('all'); setSearchQuery(''); }} className={`transition-colors ${activeFilter === 'all' && !searchQuery ? 'text-neon-cyan' : 'hover:text-neon-cyan text-white/70'}`}>INICIO</button>
          <button onClick={() => { setActiveFilter('all'); }} className={`transition-colors ${activeFilter === 'all' ? 'text-neon-cyan' : 'hover:text-neon-cyan text-white/70'}`}>EXPLORAR</button>
          <button onClick={scrollToGuide} className="hover:text-neon-cyan text-white/70 transition-colors uppercase">GUÍA TV</button>
          <button onClick={() => { setActiveFilter('favorites'); }} className={`transition-colors ${activeFilter === 'favorites' ? 'text-neon-cyan' : 'hover:text-neon-cyan text-white/70'}`}>MI LISTA</button>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-white/40 font-mono tracking-widest uppercase">Sistema Activo</div>
            <div className="text-sm font-mono text-neon-cyan">{mounted ? currentTime.toLocaleTimeString() : "--:--:--"}</div>
          </div>
          
          {loading ? (
            <div className="w-10 h-10 rounded-full bg-white/5 animate-pulse" />
          ) : user ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden md:block">
                <div className="text-xs font-bold truncate max-w-[100px]">{user.displayName}</div>
                <button onClick={handleLogout} className="text-[10px] text-white/40 hover:text-red-400 transition-colors uppercase tracking-tighter flex items-center gap-1">
                  <LogOut className="w-2 h-2" /> Salir
                </button>
              </div>
              <Avatar className="border border-neon-cyan/50 shadow-[0_0_10px_rgba(0,242,255,0.2)]">
                <AvatarImage src={user.photoURL || ''} />
                <AvatarFallback className="bg-space-gray text-neon-cyan">
                  <UserIcon className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
            </div>
          ) : (
            <Button 
              onClick={handleLogin}
              variant="outline" 
              className="rounded-full border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan hover:text-space-black transition-all shadow-[0_0_15px_rgba(0,242,255,0.1)]"
            >
              <Zap className="w-4 h-4 mr-2" /> CONECTAR
            </Button>
          )}
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0 bg-space-black">
        {/* Left Side Body Container - Player & Info (Scrolls together as a single unit) */}
        <div className="flex-1 overflow-y-auto custom-scrollbar lg:border-r border-white/10 bg-space-black/30 scroll-mt-16">
          {/* Player Section */}
          <div className="p-4 lg:p-6 bg-space-black/50 border-b border-white/10">
            <section className="relative aspect-video rounded-2xl overflow-hidden neon-border bg-black group shadow-2xl max-w-4xl mx-auto w-full">
              {selectedChannel?.streamUrl ? (
                <VideoPlayer 
                  key={selectedChannel.id}
                  url={selectedChannel.streamUrl} 
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-space-gray/20">
                  <div className="text-center">
                    <Tv className="w-16 h-16 text-white/20 mx-auto mb-4" />
                    <p className="text-white/40">No hay canales disponibles para mostrar</p>
                  </div>
                </div>
              )}
              
              {/* Live Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none">
                <Badge className="bg-red-600 hover:bg-red-700 text-white border-none px-3 py-1 animate-pulse">
                  LIVE
                </Badge>
                <Badge variant="outline" className="bg-black/50 backdrop-blur-md border-white/20 text-white">
                  1080P
                </Badge>
              </div>
            </section>
          </div>

          {/* Info Section */}
          <div className="p-4 lg:p-6">
            <section className="flex flex-col gap-4">
              {selectedChannel ? (
                <>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4">
                    <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/20 bg-gray-200 p-2 flex items-center justify-center shrink-0 shadow-md">
                      <Image 
                        src={selectedChannel.logo} 
                        alt={selectedChannel.name} 
                        width={64} 
                        height={64} 
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                        unoptimized
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <h2 className="text-3xl font-bold tracking-tight">{selectedChannel.name}</h2>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className={`rounded-full ${isFavorite(selectedChannel.id) ? 'text-red-500 hover:text-red-600' : 'text-white/20 hover:text-white/40'}`}
                          onClick={() => toggleFavorite(selectedChannel.id)}
                        >
                          <Heart className={isFavorite(selectedChannel.id) ? 'fill-current' : ''} />
                        </Button>
                      </div>
                      <div className="flex items-center gap-2 text-white/60 text-sm">
                        <Badge variant="secondary" className="bg-white/5 text-white/70 hover:bg-white/10">
                          {selectedChannel.category}
                        </Badge>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-neon-cyan" /> 12.4k Espectadores</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="border-white/10 hover:bg-white/5">
                      <Info className="w-4 h-4 mr-2" /> Detalles
                    </Button>
                    <Button className="bg-neon-cyan text-space-black hover:bg-neon-cyan/80">
                      <Calendar className="w-4 h-4 mr-2" /> Programar
                    </Button>
                  </div>
                </div>

                <Card className="glass border-white/10 p-6 rounded-2xl">
                  <div className="flex items-center gap-2 text-neon-cyan mb-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-widest">En emisión ahora</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{selectedChannel.currentProgram.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed max-w-2xl">
                    {selectedChannel.currentProgram.description}
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-neon-cyan w-3/4 shadow-[0_0_10px_rgba(0,242,255,0.5)]" />
                    </div>
                    <span className="text-xs font-mono text-white/40">
                      {selectedChannel.currentProgram.startTime} - {selectedChannel.currentProgram.endTime}
                    </span>
                  </div>
                </Card>
              </>
            ) : (
              <div className="h-48 flex items-center justify-center border border-dashed border-white/10 rounded-2xl">
                <p className="text-white/20 italic">Información de canal no disponible</p>
              </div>
            )}
          </section>

          {/* Program Guide Tabs */}
          <section ref={guideRef} className="mt-4">
            <Tabs defaultValue="guide" className="w-full">
              <TabsList className="bg-white/5 border border-white/10 p-1 rounded-xl">
                <TabsTrigger value="guide" className="rounded-lg data-[state=active]:bg-neon-cyan data-[state=active]:text-space-black">Guía de Hoy</TabsTrigger>
                <TabsTrigger value="related" className="rounded-lg data-[state=active]:bg-neon-cyan data-[state=active]:text-space-black">Canales Relacionados</TabsTrigger>
                <TabsTrigger value="chat" className="rounded-lg data-[state=active]:bg-neon-cyan data-[state=active]:text-space-black">Chat en Vivo</TabsTrigger>
              </TabsList>
              
              <TabsContent value="guide" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedChannel?.schedule.map((prog, idx) => (
                    <div key={prog.id} className={`p-4 rounded-xl border transition-all ${idx === 0 ? 'bg-neon-cyan/5 border-neon-cyan/30' : 'bg-white/5 border-white/10 hover:border-white/20'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-neon-cyan">{prog.startTime}</span>
                        {idx === 0 && <Badge className="bg-neon-cyan text-space-black text-[10px] h-4">AHORA</Badge>}
                      </div>
                      <h4 className="font-bold text-sm">{prog.title}</h4>
                    </div>
                  )) || (
                    <div className="col-span-full py-10 text-center text-white/20">
                      No hay programación disponible
                    </div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="related" className="mt-6">
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {CHANNELS.filter(c => c.id !== selectedChannel?.id).slice(0, 4).map(channel => (
                    <div 
                      key={channel.id} 
                      className="min-w-[200px] group cursor-pointer"
                      onClick={() => handleChannelSelect(channel)}
                    >
                      <div className="aspect-square w-full rounded-2xl overflow-hidden border border-white/20 bg-gray-200 mb-3 relative flex items-center justify-center shadow-md">
                        <Image 
                          src={channel.logo} 
                          alt={channel.name} 
                          fill 
                          className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                          unoptimized
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play className="w-8 h-8 text-neon-cyan" />
                        </div>
                      </div>
                      <h4 className="font-bold text-sm group-hover:text-neon-cyan transition-colors">{channel.name}</h4>
                      <p className="text-xs text-white/40">{channel.currentProgram.title}</p>
                    </div>
                  ))}
                  {CHANNELS.length <= 1 && (
                    <div className="w-full py-10 text-center text-white/20 italic">
                      No hay canales relacionados
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="chat" className="mt-6">
                <div className="h-48 glass rounded-xl flex items-center justify-center border border-white/10 italic text-white/40">
                  El chat está cargando...
                </div>
              </TabsContent>
            </Tabs>
          </section>
        </div>
      </div>

        {/* Right Side: Channel List */}
        <aside className="w-full lg:w-[400px] h-[50vh] lg:h-full border-l border-white/10 glass flex flex-col overflow-hidden shrink-0">
          <div className="p-6 border-b border-white/10 shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input 
                placeholder="Buscar canales o categorías..." 
                className="pl-10 bg-white/5 border-white/10 focus:border-neon-cyan/50 focus:ring-neon-cyan/20 rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div 
            className="flex-1 min-h-0 overflow-y-auto custom-scrollbar focus:outline-none focus:ring-1 focus:ring-neon-cyan/20"
            tabIndex={0}
          >
            <div className="p-4 flex flex-col gap-6">
              {Object.entries(groupedChannels).map(([group, channels]) => (
                <div key={group} className="flex flex-col gap-2">
                  <h3 className="text-white/40 text-xs font-mono uppercase tracking-widest pl-2 mb-1">{group}</h3>
                  {channels.map((channel) => (
                    <button
                      key={channel.id}
                      onClick={() => handleChannelSelect(channel)}
                      className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all group text-left ${
                        selectedChannel?.id === channel.id 
                        ? 'bg-neon-cyan/10 border border-neon-cyan/30' 
                        : 'hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <div className="relative w-14 h-14 shrink-0 rounded-2xl overflow-hidden border border-white/20 bg-gray-200 p-1 flex items-center justify-center shadow-sm">
                        <Image 
                          src={channel.logo} 
                          alt={channel.name} 
                          fill 
                          className="object-contain p-2"
                          referrerPolicy="no-referrer"
                          unoptimized
                        />
                        {selectedChannel?.id === channel.id && (
                          <div className="absolute inset-0 bg-neon-cyan/20 flex items-center justify-center">
                            <div className="w-2 h-2 bg-neon-cyan rounded-full animate-ping" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <div className="flex items-center gap-2 truncate">
                            <h3 className={`font-bold truncate text-sm ${selectedChannel?.id === channel.id ? 'text-neon-cyan' : 'text-white'}`}>
                              {channel.name}
                            </h3>
                            {isFavorite(channel.id) && <Heart className="w-3 h-3 text-red-500 fill-current shrink-0" />}
                          </div>
                          <span className="text-[10px] font-mono text-white/30 uppercase">{channel.category}</span>
                        </div>
                        <p className="text-xs text-white/50 truncate mb-1">
                          {channel.currentProgram.title}
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-0.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-white/30 w-1/2" />
                          </div>
                          <span className="text-[10px] font-mono text-white/30 shrink-0">
                            {channel.currentProgram.startTime}
                          </span>
                        </div>
                      </div>

                      <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${selectedChannel?.id === channel.id ? 'text-neon-cyan translate-x-1' : 'text-white/20 group-hover:text-white/40'}`} />
                    </button>
                  ))}
                </div>
              ))}
              
              {filteredChannels.length === 0 && (
                <div className="py-10 text-center text-white/40 flex flex-col items-center gap-3">
                  <Search className="w-10 h-10 opacity-20" />
                  <p>No se encontraron canales</p>
                </div>
              )}
            </div>
          </div>


        </aside>
      </div> 

      {/* Mobile Navigation Bar */}
      <nav className="lg:hidden h-16 border-t border-white/10 glass flex items-center justify-around px-2 sticky bottom-0 z-40">
        <Button 
          variant="ghost" 
          size="icon" 
          className={activeFilter === 'all' ? 'text-neon-cyan' : 'text-white/40'}
          onClick={() => { setActiveFilter('all'); setSearchQuery(''); }}
        >
          <Tv />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className={activeFilter === 'favorites' ? 'text-neon-cyan' : 'text-white/40'}
          onClick={() => { setActiveFilter('favorites'); }}
        >
          <Heart />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-white/40"
          onClick={scrollToGuide}
        >
          <Calendar />
        </Button>
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-white/40"
          onClick={handleLogin}
        >
          <UserIcon />
        </Button>
      </nav>
    </main>
  );
}
