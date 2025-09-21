import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { MessageSquare, CheckCircle, Timer, Mail, Users, Calendar, UserPlus, AlertCircle, MessageCircle, Sparkles, FileText, Activity, ClipboardCheck } from 'lucide-react';

const FeatureCarousel: React.FC = () => {
  const features = [
    {
      id: 1,
      title: "Think It. Text It. Done.",
      description: "A simple iMessage screen. You text: 'Tell Sarah to get the keys for Main St.' A single checkmark appears. Done.",
      gradient: "from-blue-500 to-blue-600",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-5/6 max-w-sm">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-white/30 rounded-full p-2">
                  <MessageSquare className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-4">
                    <p className="text-white text-sm">"Tell Sarah to get the keys for Main St."</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end">
                <CheckCircle className="w-8 h-8 text-green-400 animate-scale-in" />
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    },
    {
      id: 2,
      title: "Your Next Listing, On Autopilot.",
      description: "Archie sends: 'Looks like 123 Main St is ready. Start the listing plan?' A single 'Yes' kicks off everything.",
      gradient: "from-purple-600 to-pink-600",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-5/6 max-w-sm">
            <div className="space-y-4">
              <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-4">
                <p className="text-white text-sm mb-3">"Looks like 123 Main St is ready. Start the listing plan?"</p>
                <button className="bg-green-500/80 text-white px-6 py-2 rounded-full font-medium hover:bg-green-500 transition-colors">
                  Yes
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div key={step} className="h-2 bg-white/30 rounded-full overflow-hidden">
                    <div className={`h-full bg-green-400 rounded-full transition-all duration-500 ${step <= 2 ? 'w-full' : 'w-0'}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    },
    {
      id: 3,
      title: "Your Private Co-pilot.",
      description: "When Archie is added to a group chat, a simple 'Listening' indicator glows. Tap it, and it's off. Simple.",
      gradient: "from-green-500 to-teal-600",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-5/6 max-w-sm">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <UserPlus className="w-6 h-6 text-white/80" />
                <span className="text-white/80 text-sm">Archie joined the chat</span>
              </div>
              <div className="flex items-center justify-center">
                <button className="bg-green-500/30 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-3 hover:bg-green-500/40 transition-colors">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-white font-medium">Listening</span>
                </button>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    },
    {
      id: 4,
      title: "No New Apps. Ever.",
      description: "Your work happens where you already are: iMessage, Email and contacts. An email comes in, a task instantly appears.",
      gradient: "from-orange-500 to-red-500",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="flex gap-4 w-5/6">
            <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-4">
              <Mail className="w-8 h-8 text-white mb-2" />
              <div className="bg-white/30 rounded-lg p-3">
                <p className="text-white/90 text-xs">New inquiry from buyer...</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="text-white text-2xl animate-pulse">→</div>
            </div>
            <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-2xl p-4">
              <ClipboardCheck className="w-8 h-8 text-white mb-2" />
              <div className="bg-green-500/30 rounded-lg p-3">
                <p className="text-white/90 text-xs">Task created automatically</p>
              </div>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    },
    {
      id: 5,
      title: "The Invisible CRM.",
      description: "As you text with a client, the Notes field automatically builds a perfect timeline. You do nothing. It's just there.",
      gradient: "from-indigo-600 to-purple-600",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-5/6 max-w-sm">
            <div className="space-y-3">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-8 h-8 text-white" />
                <span className="text-white font-medium">Sarah Johnson</span>
              </div>
              <div className="bg-white/30 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white/70 text-xs mb-1">Notes</p>
                <div className="space-y-1">
                  <p className="text-white text-xs">• Interested in Main St property</p>
                  <p className="text-white text-xs">• Budget: $450-500k</p>
                  <p className="text-white text-xs animate-fade-in">• Viewing scheduled Tuesday 2pm</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    },
    {
      id: 6,
      title: "Your Team, In Sync.",
      description: "A beautifully simple board shows every task. When done, it smoothly animates to 'Complete.' Everyone sees it.",
      gradient: "from-cyan-500 to-blue-600",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-5/6 max-w-sm">
            <div className="space-y-3">
              {['Photos scheduled', 'Listing draft', 'Open house prep'].map((task, idx) => (
                <div key={idx} className={`bg-white/30 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between transition-all duration-500 ${idx === 0 ? 'opacity-50 scale-95' : ''}`}>
                  <span className={`text-white text-sm ${idx === 0 ? 'line-through' : ''}`}>{task}</span>
                  {idx === 0 && <CheckCircle className="w-5 h-5 text-green-400" />}
                </div>
              ))}
            </div>
          </div>
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    },
    {
      id: 7,
      title: "It Speaks Human.",
      description: "Archie sends: 'All set. Photos are booked for Tuesday at 10am.' Clean, simple, exactly what you'd say.",
      gradient: "from-pink-500 to-rose-600",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-5/6 max-w-sm">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-8 h-8 text-white" />
                <div className="flex-1">
                  <p className="text-white/80 text-xs mb-2">Archie</p>
                  <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-4">
                    <p className="text-white text-sm">"All set. Photos are booked for Tuesday at 10am."</p>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <span className="text-white/60 text-xs">No corporate jargon. Just human.</span>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    },
    {
      id: 8,
      title: "Proactive, Not Reactive.",
      description: "An alert pops up: 'The Robinson inspection is tomorrow. Need me to confirm with the agent?' Thinking ahead for you.",
      gradient: "from-yellow-500 to-orange-600",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-5/6 max-w-sm animate-scale-in">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-3">
                <AlertCircle className="w-6 h-6 text-yellow-400 animate-pulse" />
                <span className="text-white font-medium">Reminder</span>
              </div>
              <div className="bg-white/30 backdrop-blur-sm rounded-xl p-4">
                <p className="text-white text-sm mb-3">"The Robinson inspection is tomorrow. Need me to confirm with the agent?"</p>
                <div className="flex gap-2">
                  <button className="bg-green-500/80 text-white px-4 py-1.5 rounded-full text-sm">Yes</button>
                  <button className="bg-white/20 text-white px-4 py-1.5 rounded-full text-sm">No</button>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    },
    {
      id: 9,
      title: "Zero Training.",
      description: "Just talk to it. Text it like you would a person. There are no commands to learn. Completely intuitive.",
      gradient: "from-gray-700 to-gray-900",
      demo: (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-5/6 max-w-sm">
            <div className="space-y-4">
              <MessageCircle className="w-12 h-12 text-white mx-auto mb-4" />
              <div className="space-y-3">
                <div className="bg-white/30 backdrop-blur-sm rounded-xl p-3">
                  <p className="text-white text-sm">"Schedule a showing for tomorrow"</p>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-xl p-3">
                  <p className="text-white text-sm">"What's my day look like?"</p>
                </div>
                <div className="bg-white/30 backdrop-blur-sm rounded-xl p-3">
                  <p className="text-white text-sm">"Send contracts to the Johnsons"</p>
                </div>
              </div>
              <p className="text-white/60 text-xs text-center">Just talk naturally</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        </div>
      )
    }
  ];

  return (
    <div className="relative">
      <Carousel
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: 1,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-6">
          {features.map((feature) => (
            <CarouselItem key={feature.id} className="pl-6 md:basis-1/2 lg:basis-1/3">
              <div className={`relative w-full h-[750px] bg-gradient-to-br ${feature.gradient} rounded-3xl overflow-hidden p-6 flex flex-col shadow-2xl`}>
                {/* Visual section - 70% */}
                <div className="flex-1 relative">
                  {feature.demo}
                </div>

                {/* Text section - 30% */}
                <div className="h-[225px] flex flex-col justify-end">
                  <h3 className="text-white text-3xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/90 text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          </CarouselItem>
        ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-12 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white" />
        <CarouselNext className="hidden md:flex -right-12 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white" />
      </Carousel>
      
      {/* Carousel indicators */}
      <div className="flex justify-center gap-1.5 mt-6">
        {features.map((_, idx) => (
          <div
            key={idx}
            className="w-2 h-2 rounded-full bg-foreground/20"
          />
        ))}
      </div>
    </div>
  );
};

export default FeatureCarousel;