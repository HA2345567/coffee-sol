import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Loader2, ExternalLink } from 'lucide-react';

const CalendarPage = () => {
  const [calenderId, setCalenderId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCalendar = async () => {
      try {
        const token = localStorage.getItem('token');
        // Using the courseId you added in the database
        const courseId = "super-9"; 
        const response = await axios.get(`http://localhost:3000/calender/${courseId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCalenderId(response.data.calenderId);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load calendar. Make sure you are signed in.');
      } finally {
        setLoading(false);
      }
    };

    fetchCalendar();
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass p-8 rounded-2xl border-red-500/20 text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-zinc-900 rounded-lg text-sm hover:bg-zinc-800"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium text-zinc-300">Live Notion Sync</span>
        </div>
        <a 
          href={calenderId?.startsWith('http') ? calenderId : `https://notion.so/${calenderId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-xs font-bold transition-all text-primary"
        >
          Open External Calendar <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="glass rounded-3xl overflow-hidden border border-zinc-800 h-[70vh]">
        {calenderId ? (
          <iframe
            src={`https://logseq.github.io/notion-iframe/index.html?url=${encodeURIComponent(calenderId.startsWith('http') ? calenderId : `https://notion.so/${calenderId}`)}`} 
            className="w-full h-full border-none bg-zinc-950"
            title="Notion Calendar"
            allowFullScreen
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-4">
              <ExternalLink className="w-8 h-8 text-zinc-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">No Calendar Linked</h3>
            <p className="text-zinc-500 max-w-sm">
              This course doesn't have a Notion calendar associated with it yet.
            </p>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass p-6 rounded-2xl border-zinc-800">
          <h4 className="font-bold mb-2">Instructions</h4>
          <p className="text-sm text-zinc-400 mb-2">
            Your schedule is synced in real-time. Click on events to see more details in Notion.
          </p>
          <ul className="text-xs text-zinc-500 space-y-1 list-disc ml-4 mt-2">
            <li>Toggle between "Calendar" and "All events" tabs within the view.</li>
            <li>New events added in Notion will appear here automatically.</li>
            <li>Use the "Open External" button if you need to edit entries.</li>
          </ul>
        </div>
        <div className="glass p-6 rounded-2xl border-zinc-800">
          <h4 className="font-bold mb-2">Calendar ID</h4>
          <code className="text-xs bg-zinc-950 p-2 rounded block break-all text-primary/80">
            {calenderId || 'Not Available'}
          </code>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
