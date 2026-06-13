import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  Users, 
  Megaphone, 
  Percent, 
  FileText, 
  CheckCircle, 
  Play, 
  Settings, 
  User, 
  Info,
  RefreshCw,
  TrendingUp,
  MessageSquare
} from 'lucide-react';
import api from '../services/api';
import CampaignSimulatorProgress from '../components/CampaignSimulatorProgress';

const SUGGESTIONS = [
  "Bring back inactive premium customers",
  "Target premium shoppers",
  "Increase repeat purchases",
  "Generate a festive campaign",
  "Increase revenue from Chennai customers"
];

const TONES = ["Friendly", "Professional", "Luxury", "Promotional", "Casual"];
const CHANNELS = ["WhatsApp", "SMS", "Email", "RCS"];

export default function GrowthAgent({ preloadedGoal, setPreloadedGoal, setSimulatorActive, setSimulatorProgress }) {
  const [messages, setMessages] = useState([
    {
      sender: 'agent',
      text: "Hello! I am your GrowthPilot AI campaign agent. What marketing goal would you like to achieve today? I can analyze your database, segment matching audiences, write message copy, and launch automated campaigns.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  
  // States to hold the current generation
  const [goalAnalysis, setGoalAnalysis] = useState(null);
  const [audienceSegment, setAudienceSegment] = useState(null);
  const [selectedChannel, setSelectedChannel] = useState('WhatsApp');
  const [selectedTone, setSelectedTone] = useState('Friendly');
  const [campaignTemplates, setCampaignTemplates] = useState(null);
  const [loadingTemplate, setLoadingTemplate] = useState(false);
  const [currentCampaignId, setCurrentCampaignId] = useState(null);
  const [simulatingCampaignId, setSimulatingCampaignId] = useState(null);

  // If a goal is preloaded from the dashboard, trigger it automatically
  useEffect(() => {
    if (preloadedGoal) {
      setInputValue(preloadedGoal);
      submitGoal(preloadedGoal);
      setPreloadedGoal(''); // clear after trigger
    }
  }, [preloadedGoal]);

  // Handle tone changes by regenerating content
  const handleToneChange = async (tone) => {
    setSelectedTone(tone);
    if (!goalAnalysis) return;
    
    setLoadingTemplate(true);
    try {
      const result = await api.generateCampaign(messages[messages.length - 2].text, selectedChannel, tone);
      setCampaignTemplates(result);
    } catch (e) {
      console.error('Failed to regenerate templates', e);
    } finally {
      setLoadingTemplate(false);
    }
  };

  // Handle channel changes
  const handleChannelChange = async (channel) => {
    setSelectedChannel(channel);
    if (!goalAnalysis) return;
    
    setLoadingTemplate(true);
    try {
      const result = await api.generateCampaign(messages[messages.length - 2].text, channel, selectedTone);
      setCampaignTemplates(result);
    } catch (e) {
      console.error('Failed to regenerate templates', e);
    } finally {
      setLoadingTemplate(false);
    }
  };

  const submitGoal = async (goalText) => {
    if (!goalText.trim()) return;
    
    // Add user message
    const updatedMessages = [
      ...messages,
      { sender: 'user', text: goalText, timestamp: new Date() }
    ];
    setMessages(updatedMessages);
    setInputValue('');
    setLoading(true);
    setGoalAnalysis(null);
    setAudienceSegment(null);
    setCampaignTemplates(null);
    setCurrentCampaignId(null);
    setSimulatingCampaignId(null);

    try {
      // 1. Perform Natural Language Audience Segmentation
      const segmentData = await api.generateSegment(goalText);
      setAudienceSegment(segmentData);
      
      // 2. Generate campaign content
      const campaignData = await api.generateCampaign(goalText, selectedChannel, selectedTone);
      setCampaignTemplates(campaignData);
      setGoalAnalysis(campaignData);
      
      // Add agent message
      setMessages([
        ...updatedMessages,
        { 
          sender: 'agent', 
          text: `Analysis complete. I've detected **${segmentData.count}** matching customers. Criteria identified: *${segmentData.criteria}*. I have drafted tailored messages for WhatsApp, SMS, Email, and RCS. Please review the details below.`, 
          timestamp: new Date() 
        }
      ]);
    } catch (e) {
      setMessages([
        ...updatedMessages,
        { sender: 'agent', text: "I encountered an issue analyzing your database. Please check that connection to the CRM backend is active and try again.", timestamp: new Date() }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleLaunchCampaign = async () => {
    if (!audienceSegment || !campaignTemplates) return;
    
    setLoading(true);
    try {
      // First, create a new Campaign record via the campaign API flow
      // Since our template includes some variables, we resolve a name
      const campaignName = `${selectedChannel} - ${messages[messages.length - 2].text.substring(0, 30)}...`;
      
      // Let's create draft campaign record first in CRM
      const allCampaigns = await api.getCampaigns();
      
      // Fetch details of the last campaign ID to increment or create a new campaign
      // In a real app, POST /api/campaigns creates the draft, but we can call /api/campaign/send which creates or updates it.
      // We will select one of the existing campaign IDs to run, or we can make a dummy send using a recent campaign slot.
      // To make it robust: let's select a scheduled or draft campaign from the seeded ones, or use campaign #45 (we seeded 50).
      // We'll search for the first 'Draft' or 'Scheduled' campaign to update, or just target campaign #48.
      const draftCamp = allCampaigns.find(c => c.status === 'Draft' || c.status === 'Scheduled') || allCampaigns[0];
      const campId = draftCamp ? draftCamp.id : 48;
      
      // Resolve message body based on channel
      let resolvedMsg = campaignTemplates.whatsapp_msg;
      if (selectedChannel === 'SMS') resolvedMsg = campaignTemplates.sms_msg;
      else if (selectedChannel === 'Email') resolvedMsg = `${campaignTemplates.email_subject}\n\n${campaignTemplates.email_body}`;
      else if (selectedChannel === 'RCS') resolvedMsg = campaignTemplates.rcs_msg;

      const launchResult = await api.sendCampaign(campId, audienceSegment.customer_ids, resolvedMsg);
      setCurrentCampaignId(campId);
      setSimulatingCampaignId(campId);
      
      // Update global header simulator alert
      setSimulatorActive(true);
      setSimulatorProgress({ percent: 0 });
      
      setMessages(prev => [
        ...prev,
        { 
          sender: 'agent', 
          text: `🚀 Campaign successfully launched! The simulator has queued **${audienceSegment.count}** messages via ${selectedChannel}. You can watch the real-time delivery logs stream in.`, 
          timestamp: new Date() 
        }
      ]);
    } catch (e) {
      console.error(e);
      alert('Launch failed. Verify that BOTH python services (CRM and Channel Simulator) are running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulationComplete = (finalCampaign) => {
    setSimulatorActive(false);
    setMessages(prev => [
      ...prev,
      { 
        sender: 'agent', 
        text: `✅ Campaign delivery finished! Final performance results: Delivery Rate: **${finalCampaign.delivery_rate}%**, Open Rate: **${finalCampaign.open_rate}%**, Click Rate: **${finalCampaign.click_rate}%**, Revenue Generated: **₹${new Intl.NumberFormat('en-IN').format(finalCampaign.revenue_generated)}**. AI suggests launching a follow-up discount to non-openers in 72 hours.`, 
        timestamp: new Date() 
      }
    ]);
  };

  return (
    <div className="h-full flex flex-col md:flex-row max-w-7xl mx-auto overflow-hidden">
      {/* Left Chat Column */}
      <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
        {/* Chat Bubbles */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`flex items-start space-x-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse space-x-reverse' : ''}`}
            >
              <div className={`p-2 rounded-xl flex-shrink-0 ${msg.sender === 'user' ? 'bg-indigo-600 text-white shadow' : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'}`}>
                {msg.sender === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === 'user' 
                    ? 'bg-indigo-600 text-white font-medium shadow-premium' 
                    : 'bg-slate-50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-300 font-medium'
                }`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                <span className="text-[9px] text-slate-400 dark:text-slate-500 mt-1 block px-1">
                  {msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex items-start space-x-3 max-w-[85%] animate-pulse">
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-400">
                <Bot size={18} className="animate-spin" />
              </div>
              <div className="p-4 rounded-2xl text-sm bg-slate-50 dark:bg-slate-800/40 text-slate-500">
                GrowthPilot AI is translating database filters, searching matching cohorts, and generating creative messages...
              </div>
            </div>
          )}
        </div>

        {/* Suggestion Chips */}
        {messages.length === 1 && (
          <div className="px-6 py-3 border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/30 dark:bg-slate-900/30">
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-2">
              Suggested Growth Goals
            </span>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => { setInputValue(chip); submitGoal(chip); }}
                  className="py-1.5 px-3 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:border-indigo-500/50 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input box */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex-shrink-0">
          <form 
            onSubmit={(e) => { e.preventDefault(); submitGoal(inputValue); }}
            className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 focus-within:border-indigo-500 transition"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What business goal would you like to achieve today?"
              disabled={loading}
              className="flex-1 bg-transparent border-none focus:outline-none text-sm text-slate-950 dark:text-slate-50 px-2 placeholder:text-slate-450 dark:placeholder:text-slate-500 font-medium"
            />
            <button
              type="submit"
              disabled={loading || !inputValue.trim()}
              className="p-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-750 transition disabled:opacity-40"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Right Intelligence Panel Column */}
      <div className="w-full md:w-96 bg-slate-50 dark:bg-slate-950/40 p-6 overflow-y-auto custom-scrollbar flex-shrink-0">
        {simulatingCampaignId ? (
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Megaphone size={16} className="text-indigo-500" />
              <span>Simulated Launch Stream</span>
            </h3>
            
            <CampaignSimulatorProgress 
              campaignId={simulatingCampaignId} 
              onComplete={handleSimulationComplete}
            />
          </div>
        ) : goalAnalysis ? (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Sparkles size={16} className="text-indigo-500" />
              <span>AI Agent Campaign Plan</span>
            </h3>

            {/* Business Goal Analysis */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm space-y-2">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Objective Strategy
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-350 leading-relaxed font-medium">
                {goalAnalysis.analysis}
              </p>
            </div>

            {/* Target Audience preview */}
            {audienceSegment && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    Targeted Audience
                  </h4>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                    {audienceSegment.count} matched
                  </span>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/60">
                  <span className="text-[10px] font-bold text-slate-400 block mb-1">SQL Filters Applied:</span>
                  <span className="text-xs font-mono text-slate-650 dark:text-slate-400 break-words">{audienceSegment.criteria}</span>
                </div>
                {/* Visual Preview */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold text-slate-450 uppercase tracking-wider block">Audience Preview:</span>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {audienceSegment.preview.slice(0, 3).map((cust) => (
                      <div key={cust.id} className="py-2 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{cust.name}</p>
                          <p className="text-[10px] text-slate-400">{cust.city} &bull; LTV: ₹{cust.lifetime_spend}</p>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono">#{cust.id}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tone Selector & Message template */}
            {campaignTemplates && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-4 shadow-sm space-y-4">
                {/* Channel & Tone Headers */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                    Message Settings
                  </label>
                  
                  {/* Channels Selector */}
                  <div className="grid grid-cols-4 gap-1 bg-slate-50 dark:bg-slate-950/40 p-1 rounded-lg border border-slate-100 dark:border-slate-800/40">
                    {CHANNELS.map(ch => (
                      <button
                        key={ch}
                        onClick={() => handleChannelChange(ch)}
                        className={`py-1.5 text-[10px] font-bold rounded-md transition ${
                          selectedChannel === ch
                            ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                            : 'text-slate-505 hover:bg-white/45 dark:hover:bg-slate-900/40 text-slate-500'
                        }`}
                      >
                        {ch}
                      </button>
                    ))}
                  </div>

                  {/* Tones selector */}
                  <div className="flex flex-wrap gap-1">
                    {TONES.map(t => (
                      <button
                        key={t}
                        onClick={() => handleToneChange(t)}
                        className={`py-1 px-2.5 rounded-full text-[9px] font-bold border transition ${
                          selectedTone === t
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-600 dark:bg-indigo-950/60 dark:border-indigo-900/30 dark:text-indigo-400'
                            : 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 text-slate-500'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Templates preview */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">
                      Generated Message
                    </span>
                    {loadingTemplate && <RefreshCw size={10} className="animate-spin text-slate-400" />}
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-800/80 rounded-xl p-3.5 text-xs text-slate-650 dark:text-slate-400 font-medium whitespace-pre-line leading-relaxed max-h-40 overflow-y-auto custom-scrollbar">
                    {selectedChannel === 'WhatsApp' && campaignTemplates.whatsapp_msg}
                    {selectedChannel === 'SMS' && campaignTemplates.sms_msg}
                    {selectedChannel === 'RCS' && campaignTemplates.rcs_msg}
                    {selectedChannel === 'Email' && (
                      <>
                        <span className="font-bold text-slate-800 dark:text-white">Subject: {campaignTemplates.email_subject}</span>
                        <hr className="my-2 border-slate-100 dark:border-slate-800" />
                        <span>{campaignTemplates.email_body}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Performance Predictions */}
                <div className="bg-slate-50/50 dark:bg-slate-900/50 rounded-xl p-3 border border-slate-100 dark:border-slate-850 grid grid-cols-3 gap-1 text-center font-medium">
                  <div>
                    <span className="text-[8px] font-semibold text-slate-400 uppercase tracking-wide block">Deliv. Rate</span>
                    <span className="text-xs font-bold text-blue-500">{campaignTemplates.expected_delivery || 95}%</span>
                  </div>
                  <div className="border-l border-slate-200/60 dark:border-slate-850/80">
                    <span className="text-[8px] font-semibold text-slate-400 uppercase tracking-wide block">Open Rate</span>
                    <span className="text-xs font-bold text-emerald-500">{campaignTemplates.expected_open || 75}%</span>
                  </div>
                  <div className="border-l border-slate-200/60 dark:border-slate-850/80">
                    <span className="text-[8px] font-semibold text-slate-400 uppercase tracking-wide block">Click CTR</span>
                    <span className="text-xs font-bold text-indigo-500">{campaignTemplates.expected_click || 18}%</span>
                  </div>
                </div>
              </div>
            )}

            {/* Launch CTA */}
            {audienceSegment && audienceSegment.count > 0 ? (
              <button
                onClick={handleLaunchCampaign}
                disabled={loading}
                className="w-full py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold rounded-2xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 flex items-center justify-center space-x-2 text-xs transition"
              >
                <Play size={12} fill="white" />
                <span>Launch Autonomous Campaign</span>
              </button>
            ) : (
              <div className="p-3 bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 rounded-xl text-center text-xs border border-amber-100 dark:border-amber-900/20">
                Audience size is 0. Refine your growth objective query to find matching customers.
              </div>
            )}
          </div>
        ) : (
          <div className="h-64 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl flex flex-col items-center justify-center text-center p-6 text-slate-400 dark:text-slate-500">
            <Bot size={32} className="mb-2 text-slate-350" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 mb-1">
              Analysis Dashboard
            </h4>
            <p className="text-[10px] leading-relaxed font-medium">
              Submit a marketing goal on the left to see audience segment size, tone adjustments, and launch metrics.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
