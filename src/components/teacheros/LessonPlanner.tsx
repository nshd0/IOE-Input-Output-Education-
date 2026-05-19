import { useState } from 'react';
import { Sparkles, Loader2, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export function LessonPlanner() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/teacher/lesson-plan', {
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
          <h2 className="text-3xl font-black uppercase tracking-tight">Lesson Design</h2>
          <p className="label-mono">NCF ALIGNMENT ENGINE</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="grade" className="label-mono">Grade Level</Label>
              <Select name="grade" defaultValue="6">
                <SelectTrigger className="rounded-none border-white/10 bg-white/5 h-12">
                  <SelectValue placeholder="Select grade" />
                </SelectTrigger>
                <SelectContent className="rounded-none border-white/10 bg-ioe-dark">
                  {[...Array(12)].map((_, i) => (
                    <SelectItem key={i} value={(i + 1).toString()}>Grade {i + 1}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration" className="label-mono">Duration (mins)</Label>
              <Input id="duration" name="duration" placeholder="e.g. 40" defaultValue="45" type="number" className="rounded-none border-white/10 bg-white/5 h-12" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject" className="label-mono">Subject</Label>
            <Input id="subject" name="subject" placeholder="e.g. Science" required className="rounded-none border-white/10 bg-white/5 h-12" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="topic" className="label-mono">Main Topic</Label>
            <Input id="topic" name="topic" placeholder="e.g. Photosynthesis" required className="rounded-none border-white/10 bg-white/5 h-12" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="objectives" className="label-mono">Specific Objectives</Label>
            <Textarea 
              id="objectives" 
              name="objectives" 
              placeholder="e.g. Understanding the role of sunlight..." 
              className="min-h-[120px] rounded-none border-white/10 bg-white/5 resize-none"
            />
          </div>

          <Button type="submit" className="w-full h-14 bg-white text-black hover:bg-ioe-orange font-black uppercase tracking-widest transition-colors" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Blueprint
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="bg-white/5 relative min-h-[600px] flex flex-col">
        <div className="p-8 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="label-mono">AI OUTPUT PREVIEW</div>
          {result && (
            <div className="flex gap-4">
              <button 
                onClick={copyToClipboard}
                className="label-mono hover:text-white transition-colors"
              >
                {copied ? 'Copied' : 'Copy Text'}
              </button>
              <button className="label-mono hover:text-white transition-colors">Export</button>
            </div>
          )}
        </div>
        
        <div className="flex-1 overflow-y-auto p-12">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-20">
              <BookOpen className="w-16 h-16 mb-4" />
              <p className="label-mono">Waiting for input parameters</p>
            </div>
          )}
          
          {loading && (
            <div className="h-full flex flex-col items-center justify-center">
              <motion.div 
                className="w-12 h-12 border-4 border-ioe-orange border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              />
              <p className="mt-6 label-mono animate-pulse">Architecting Plan...</p>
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
