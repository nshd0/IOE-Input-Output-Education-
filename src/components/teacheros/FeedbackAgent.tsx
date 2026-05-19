import { useState } from 'react';
import { Sparkles, Loader2, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export function FeedbackAgent() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/teacher/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const resData = await response.json();
      setResult(resData.content);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2">
      <div className="p-8 border-r border-white/10 space-y-8">
        <div className="space-y-1">
          <h2 className="text-3xl font-black uppercase tracking-tight">Feedback Loop</h2>
          <p className="label-mono">DIFFERENTIATED RESPONSE ENGINE</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="feedbackTone" className="label-mono">Feedback Tone</Label>
            <Select name="feedbackTone" defaultValue="Encouraging">
              <SelectTrigger className="rounded-none border-white/10 bg-white/5 h-12">
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent className="rounded-none border-white/10 bg-ioe-dark">
                <SelectItem value="Encouraging">Encouraging & Warm</SelectItem>
                <SelectItem value="Critical">Critical & Detailed</SelectItem>
                <SelectItem value="Brief">Brief & Direct</SelectItem>
                <SelectItem value="Analytical">Analytical (Focus on logic)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="studentWork" className="label-mono">Student Work Sample</Label>
            <Textarea 
              id="studentWork" 
              name="studentWork" 
              placeholder="Paste student text here..." 
              className="min-h-[200px] rounded-none border-white/10 bg-white/5 resize-none"
              required
            />
          </div>

          <Button type="submit" className="w-full h-14 bg-white text-black hover:bg-ioe-orange font-black uppercase tracking-widest transition-colors" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Feedback
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="bg-white/5 relative min-h-[600px] flex flex-col">
        <div className="p-8 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="label-mono">TEACHER'S DRAFT</div>
          {result && (
            <div className="flex gap-4">
              <button 
                onClick={copyToClipboard}
                className="label-mono hover:text-white transition-colors"
              >
                {copied ? 'Copied' : 'Copy Text'}
              </button>
            </div>
          )}
        </div>
        
        <div className="flex-1 overflow-y-auto p-12">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
              <MessageSquare className="w-16 h-16 mb-4" />
              <p className="label-mono">Awaiting student work sample</p>
            </div>
          )}
          
          {loading && (
            <div className="h-full flex flex-col items-center justify-center">
              <motion.div 
                className="w-12 h-12 border-4 border-ioe-orange border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              />
              <p className="mt-6 label-mono animate-pulse">Reviewing Submission...</p>
            </div>
          )}

          {result && (
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
