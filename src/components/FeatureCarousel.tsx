import React, { useState } from 'react';
import { MessageSquare, CheckCircle, Timer, Mail, Users, Calendar, UserPlus, AlertCircle, MessageCircle, Sparkles, FileText, Activity, ClipboardCheck, ArrowUpRight, Zap, Shield, Brain, Clock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

const FeatureCarousel: React.FC = () => {
  const [openModal, setOpenModal] = useState<number | null>(null);
  
  const features = [
    {
      id: 1,
      title: "Paperwork, Done.",
      description: "Listing paperwork (RECO Info Guide, Listing Agreement) prepared and sent for e‑signature. No templates. No portals.",
      gradient: "from-blue-500 to-blue-600",
      expandedContent: {
        subtitle: "Automated document prep & e‑sign",
        details: "Archie fills required forms, packages them, and manages e‑sign automatically. You just review and approve via text.",
        benefits: [
          "Pre‑filled compliant templates",
          "One‑tap approvals over text",
          "Automatic filing to SkySlope",
          "Status updates you can trust"
        ],
        useCases: [
          "Send listing agreement for signature",
          "Issue buyer rep agreement",
          "Collect signed waiver / NOF",
          "Route signed docs to compliance"
        ]
      },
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
                  <p className="text-white text-sm">"Prepare listing agreement and send for signatures."</p>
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
      title: "Draft MLS & Cornerstone.",
      description: "LLM drafts your MLS description and metadata. You get a PDF preview by text. Reply with edits, and it updates.",
      gradient: "from-purple-600 to-pink-600",
      expandedContent: {
        subtitle: "Listing copy & data, auto‑generated",
        details: "Once key details and photos are in, Archie drafts the MLS and brokerage listing. You approve; it moves it forward.",
        benefits: [
          "Fast, on‑brand descriptions",
          "Metadata auto‑filled",
          "PDF preview via text",
          "Iterate by replying"
        ],
        useCases: [
          "Draft MLS from photos + notes",
          "Update rooms, features, inclusions",
          "Export for Cornerstone/website",
          "Send final copy to agent for approval"
        ]
      },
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
      title: "Showings, Handled.",
      description: "Configures BrokerBay showing instructions from your preferences. Shares screenshots for a quick thumbs‑up.",
      gradient: "from-green-500 to-teal-600",
      expandedContent: {
        subtitle: "BrokerBay setup & coordination",
        details: "Archie sets instructions, updates availability, and requests a quick visual confirm before going live.",
        benefits: [
          "Default templates applied",
          "Quick visual confirmation",
          "Auto‑update as status changes",
          "Less time in portals"
        ],
        useCases: [
          "Configure codes and notes",
          "Pause/resume showings",
          "Share instructions with co‑op",
          "Capture feedback automatically"
        ]
      },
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
      title: "Compliance, Built In.",
      description: "SkySlope package assembly, deposit docs, FINTRAC checks. Archie asks, collects, and files. Humans verify when needed.",
      gradient: "from-orange-500 to-red-500",
      expandedContent: {
        subtitle: "SkySlope + FINTRAC",
        details: "Archie compiles, uploads, and flags missing items. Human compliance reviews remain in the loop.",
        benefits: [
          "Auto‑compiled packages",
          "Deposit slip & ID capture",
          "Status dashboard",
          "Audit‑ready files"
        ],
        useCases: [
          "Send deposit docs to deals email",
          "Upload signed lease to SkySlope",
          "Review closing completeness",
          "Request bank draft & IDs"
        ]
      },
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
      title: "Client Communication.",
      description: "Congratulations emails, key‑exchange instructions, co‑op requests—sent on time, in your voice.",
      gradient: "from-indigo-600 to-purple-600",
      expandedContent: {
        subtitle: "Automated emails & texts",
        details: "Archie handles milestone communications and keeps everyone in the loop without you lifting a finger.",
        benefits: [
          "On‑brand templates",
          "Right message, right time",
          "Co‑op and lawyer coordination",
          "Clear confirmations"
        ],
        useCases: [
          "Send final congratulations after closing",
          "Email co‑op for buyer’s lawyer info",
          "Send lawyer email package",
          "Send key exchange instructions"
        ]
      },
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
      title: "Tracking Sheets, Updated.",
      description: "EARE TV, sales tracking, lease tracking, sign & lockbox—kept current automatically.",
      gradient: "from-cyan-500 to-blue-600",
      expandedContent: {
        subtitle: "Brokerage data hygiene",
        details: "Archie updates your spreadsheets and dashboards so you don’t have to.",
        benefits: [
          "No more manual updates",
          "TV boards always correct",
          "Lease/sales tabs accurate",
          "Reusable reporting"
        ],
        useCases: [
          "Update EARE TV",
          "Switch conditional to firm",
          "Log sign & lockbox inventory",
          "Archive Slack threads after close"
        ]
      },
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
      title: "Calendar & Follow‑Ups.",
      description: "Closing dates scheduled. One‑month post‑move‑in follow‑ups set. Reminders you won’t miss.",
      gradient: "from-pink-500 to-rose-600",
      expandedContent: {
        subtitle: "Never miss a moment",
        details: "Key dates land on your calendar, and Archie checks in when it matters.",
        benefits: [
          "Calendar integration",
          "Proactive reminders",
          "Simple confirmations",
          "Agent‑friendly summaries"
        ],
        useCases: [
          "Schedule closing date",
          "Set 1‑month move‑in follow‑up",
          "Confirm inspection reminders",
          "Daily plan by text"
        ]
      },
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
      title: "No New Apps.",
      description: "Everything runs through your texts, calls, voice memos, Contacts, and Calendar. It’s invisible.",
      gradient: "from-yellow-500 to-orange-600",
      expandedContent: {
        subtitle: "Work where you already are",
        details: "Archie meets you in your native tools. Say it. Text it. Done.",
        benefits: [
          "Zero learning curve",
          "Faster adoption",
          "Less context switching",
          "Happier teams"
        ],
        useCases: [
          "Text to create a task",
          "Reply to approve a draft",
          "Send a voice memo to brief Archie",
          "Contacts stay in sync automatically"
        ]
      },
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
      expandedContent: {
        subtitle: "Instant Productivity",
        details: "Start using Archie immediately. No manuals, no training sessions, no commands to memorize. Just natural conversation.",
        benefits: [
          "No learning curve",
          "Intuitive interaction",
          "Natural language processing",
          "Immediate value"
        ],
        useCases: [
          "Ask questions naturally",
          "Give instructions conversationally",
          "Request help in plain English",
          "No technical knowledge needed"
        ]
      },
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
    <div className="relative w-full">
      {/* Horizontal scroll container (full-bleed, no parent rounding) */}
      <div className="feature-carousel-scroll overflow-x-auto overflow-y-visible scroll-smooth snap-x snap-mandatory">
        <div className="flex gap-6 pb-6 px-6 md:px-10">
          {features.map((feature) => (
            <Dialog key={feature.id} open={openModal === feature.id} onOpenChange={(open) => !open && setOpenModal(null)}>
              <div className={`relative flex-none w-[88vw] sm:w-[420px] md:w-[480px] h-[750px] bg-gradient-to-br ${feature.gradient} rounded-3xl overflow-hidden p-6 flex flex-col shadow-2xl snap-start`}>
                {/* Visual section - 70% */}
                <div className="flex-1 relative">
                  {feature.demo}
                </div>

                {/* Text section - 30% */}
                <div className="h-[225px] flex flex-col justify-end relative">
                  <h3 className="text-white text-3xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-white/90 text-base leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Modal trigger button */}
                  <DialogTrigger asChild>
                    <button 
                      onClick={() => setOpenModal(feature.id)}
                      className="absolute bottom-0 right-0 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white rounded-2xl px-4 py-2 flex items-center gap-2 transition-all duration-200 hover:scale-105"
                    >
                      <span className="text-sm font-medium">Learn More</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </DialogTrigger>
                </div>
              </div>
              
              {/* Modal Content */}
              <DialogContent className={`max-w-4xl h-[90vh] overflow-y-auto bg-gradient-to-br ${feature.gradient} border-white/20`}>
                <DialogHeader>
                  <DialogTitle className="text-3xl font-bold text-white">{feature.title}</DialogTitle>
                  <DialogDescription className="text-lg text-white/90 mt-2">
                    {feature.expandedContent.subtitle}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6 mt-6">
                  {/* Enhanced Visual Demo */}
                  <div className="relative h-[300px] bg-white/10 backdrop-blur-sm rounded-2xl p-6 overflow-hidden">
                    {feature.demo}
                  </div>
                  
                  {/* Detailed Description */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <p className="text-white/90 text-base leading-relaxed">
                      {feature.expandedContent.details}
                    </p>
                  </div>
                  
                  {/* Key Benefits */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <h4 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5" />
                      Key Benefits
                    </h4>
                    <ul className="space-y-3">
                      {feature.expandedContent.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <span className="text-white/90">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Use Cases */}
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <h4 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      Example Use Cases
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {feature.expandedContent.useCases.map((useCase, idx) => (
                        <div key={idx} className="bg-white/10 rounded-lg p-3 flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0" />
                          <span className="text-white/90 text-sm">{useCase}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureCarousel;