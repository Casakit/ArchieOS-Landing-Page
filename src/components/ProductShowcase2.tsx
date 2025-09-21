import { Bell, MessageSquare, Phone, Database, Users, Calendar, FileText, Clock, X } from 'lucide-react';

const ProductShowcase2 = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Death by a thousand cuts</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every missed lead, every scattered system, every hour wasted - they all add up to lost revenue and burned-out agents.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Lost Leads Card */}
          <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-red-500/10 via-red-600/5 to-orange-500/10 border border-red-500/20">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2 text-foreground">Lost Leads</h3>
              <p className="text-muted-foreground mb-8">
                Missed calls, forgotten texts, and buried emails mean lost opportunities.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-red-500">
                  <Bell className="w-5 h-5" />
                  <span className="text-sm text-foreground">17 missed notifications</span>
                </div>
                <div className="flex items-center gap-3 text-orange-500">
                  <MessageSquare className="w-5 h-5" />
                  <span className="text-sm text-foreground">23 unread messages</span>
                </div>
                <div className="flex items-center gap-3 text-yellow-500">
                  <Phone className="w-5 h-5" />
                  <span className="text-sm text-foreground">8 missed calls today</span>
                </div>
              </div>
            </div>
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500/20 to-transparent rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-orange-500/20 to-transparent rounded-full blur-xl" />
          </div>

          {/* Scattered Systems Card */}
          <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-purple-500/10 via-blue-600/5 to-indigo-500/10 border border-purple-500/20">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2 text-foreground">Scattered Systems</h3>
              <p className="text-muted-foreground mb-8">
                Juggling multiple platforms means dropped balls and wasted time.
              </p>
              
              <div className="relative h-32">
                <Database className="absolute top-0 left-4 w-8 h-8 text-purple-500" />
                <Users className="absolute top-0 right-4 w-8 h-8 text-blue-500" />
                <Calendar className="absolute bottom-0 left-4 w-8 h-8 text-indigo-500" />
                <FileText className="absolute bottom-0 right-4 w-8 h-8 text-purple-400" />
                <X className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-red-500/50" />
              </div>
            </div>
            
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-2xl" />
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-blue-500/20 to-transparent rounded-full blur-xl" />
          </div>

          {/* Time Drain Card */}
          <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-br from-amber-500/10 via-yellow-600/5 to-orange-500/10 border border-amber-500/20">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2 text-foreground">Time Drain</h3>
              <p className="text-muted-foreground mb-8">
                80% admin work, 20% selling - the equation that kills growth.
              </p>
              
              <div className="relative h-32 flex items-center justify-center">
                <Clock className="w-16 h-16 text-amber-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1">
                      <span>Admin</span>
                      <span>80%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-4/5 bg-gradient-to-r from-amber-500 to-orange-500" />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-4 mb-1">
                      <span>Selling</span>
                      <span>20%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-1/5 bg-gradient-to-r from-green-500 to-emerald-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-yellow-500/20 to-transparent rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase2;