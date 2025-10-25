import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function RequestDemo() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setErr(null);
    const { error } = await supabase.functions.invoke('submit-demo-request', {
      body: { name: fullName, email, org: company, notes }
    });
    setLoading(false);
    if (error) return setErr(error.message);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="mx-auto max-w-md p-6 text-center">
        <h1 className="text-2xl font-semibold">Request Demo</h1>
        <p className="text-muted-foreground mt-2">We'd love to show you around</p>
        <div className="mt-6 rounded border p-4">
          <p>We'll get back to you within 24 hours</p>
          <p className="text-sm text-muted-foreground mt-1">No spam, just product love</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold">Request Demo</h1>
      <p className="text-muted-foreground mt-2">We'd love to show you around</p>
      <form onSubmit={onSubmit} className="space-y-4 mt-6">
        <div>
          <Label>Full Name</Label>
          <Input required value={fullName} onChange={e=>setFullName(e.target.value)} />
        </div>
        <div>
          <Label>Work Email</Label>
          <Input type="email" required value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <Label>Company Name / Organization</Label>
          <Input required value={company} onChange={e=>setCompany(e.target.value)} />
        </div>
        <div>
          <Label>Anything specific you'd like us to cover? (Optional)</Label>
          <Textarea value={notes} onChange={e=>setNotes(e.target.value)} />
        </div>
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? 'Submitting…' : 'Show Me the Demo'}
        </Button>
        <p className="text-sm text-muted-foreground text-center">
          We'll get back to you within 24 hours<br/>No spam, just product love
        </p>
      </form>
    </div>
  );
}
