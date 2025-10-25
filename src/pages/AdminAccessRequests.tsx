import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type DemoReq = {
  id: string; name: string; email: string; org: string;
  notes: string | null; status: 'pending'|'approved'|'rejected';
  created_at: string;
};

export default function AdminAccessRequests() {
  const [requests, setRequests] = useState<DemoReq[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  // Admin tool: create test user
  const [newUserEmail, setNewUserEmail] = useState('');
  const [generatedPass, setGeneratedPass] = useState<string | null>(null);

  const fetchRequests = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('demo_requests')
      .select('id, name, email, org, notes, status, created_at')
      .order('created_at', { ascending: false });
    if (!error) setRequests(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchRequests(); }, []);

  const approve = async (id: string) => {
    setProcessing(id);
    const { error } = await supabase.functions.invoke('grant-demo-access', { body: { request_id: id } });
    setProcessing(null);
    if (!error) fetchRequests();
    else alert('Failed to grant access (are you admin?)');
  };

  const reject = async (id: string) => {
    setProcessing(id);
    const { error } = await supabase
      .from('demo_requests')
      .update({ status: 'rejected' })
      .eq('id', id);
    setProcessing(null);
    if (!error) fetchRequests();
    else alert('Failed to reject');
  };

  const createTestUser = async () => {
    setGeneratedPass(null);
    const { data, error } = await supabase.functions.invoke('admin-create-user', {
      body: { email: newUserEmail }
    });
    if (error) return alert(error.message || 'Failed to create user');
    if (data?.password) setGeneratedPass(data.password);
    alert('User created');
  };

  return (
    <div className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-semibold mb-2">Demo Access Requests</h1>
      <p className="text-sm text-muted-foreground mb-6">Manage demo access for potential clients.</p>

      <div className="mb-8 p-4 border rounded">
        <h2 className="font-medium mb-2">Create Test User (Admin only)</h2>
        <div className="flex gap-2 items-end">
          <div className="flex-1">
            <Label>Email</Label>
            <Input placeholder="user@example.com" value={newUserEmail} onChange={e=>setNewUserEmail(e.target.value)} />
          </div>
          <Button onClick={createTestUser}>Create</Button>
        </div>
        {generatedPass && (
          <p className="text-sm mt-2">
            Generated password (copy now): <code className="bg-muted px-1 py-0.5 rounded">{generatedPass}</code>
          </p>
        )}
      </div>

      {loading ? (
        <div>Loading…</div>
      ) : requests.length === 0 ? (
        <div className="text-muted-foreground">No demo requests yet.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left border-b">
              <tr>
                <th className="py-2 pr-4">Name</th>
                <th className="py-2 pr-4">Email</th>
                <th className="py-2 pr-4">Company</th>
                <th className="py-2 pr-4">Notes</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 pr-4">Submitted</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(r => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{r.name}</td>
                  <td className="py-2 pr-4">{r.email}</td>
                  <td className="py-2 pr-4">{r.org}</td>
                  <td className="py-2 pr-4 max-w-xs truncate">{r.notes || '—'}</td>
                  <td className="py-2 pr-4">{r.status}</td>
                  <td className="py-2 pr-4">{new Date(r.created_at).toLocaleString()}</td>
                  <td className="py-2">
                    {r.status === 'pending' ? (
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => approve(r.id)} disabled={processing === r.id}>
                          {processing === r.id ? 'Approving…' : 'Approve'}
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => reject(r.id)} disabled={processing === r.id}>
                          Reject
                        </Button>
                      </div>
                    ) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
