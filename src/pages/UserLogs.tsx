import { useState } from 'react';
import { usePageTitle } from '@/hooks/use-page-title';
import { PageHeader } from '@/components/ui/page-header';
import { DataTable } from '@/components/ui/data-table';
interface UserLog {
  id: string;
  user: string;
  action: string;
  details: string;
  timestamp: string;
}

const userLogs: UserLog[] = [];
import { Search, Clock, User, Activity } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function UserLogs() {
  usePageTitle('User Logs');
  const [searchQuery, setSearchQuery] = useState('');
  const [userFilter, setUserFilter] = useState<string>('all');

  const uniqueUsers = [...new Set(userLogs.map((log) => log.user))];

  const filteredLogs = userLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesUser = userFilter === 'all' || log.user === userFilter;
    return matchesSearch && matchesUser;
  });

  const getActionColor = (action: string) => {
    if (action.includes('Created') || action.includes('Added')) return 'text-palm';
    if (action.includes('Updated') || action.includes('Changed')) return 'text-ocean';
    if (action.includes('Processed') || action.includes('Check')) return 'text-warning';
    if (action.includes('Deleted') || action.includes('Cancelled')) return 'text-coral';
    return 'text-foreground';
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="User Activity Logs"
        description="Track staff actions and system events"
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-ocean-light flex items-center justify-center">
              <Activity className="w-6 h-6 text-ocean" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Actions Today</p>
              <p className="text-2xl font-display font-semibold">{userLogs.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-palm-light flex items-center justify-center">
              <User className="w-6 h-6 text-palm" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Staff</p>
              <p className="text-2xl font-display font-semibold">{uniqueUsers.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
              <Clock className="w-6 h-6 text-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Last Activity</p>
              <p className="text-lg font-medium">{userLogs[0]?.timestamp.split(' ')[1]}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search actions or details..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 input-resort"
          />
        </div>
        <Select value={userFilter} onValueChange={setUserFilter}>
          <SelectTrigger className="w-full sm:w-48 input-resort">
            <SelectValue placeholder="Filter by user" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Users</SelectItem>
            {uniqueUsers.map((user) => (
              <SelectItem key={user} value={user}>
                {user}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Activity Timeline */}
      <div className="bg-card rounded-xl shadow-resort border border-border/50 p-6">
        <h3 className="font-display text-lg font-semibold mb-6">Recent Activity</h3>
        <div className="space-y-6">
          {filteredLogs.map((log, index) => (
            <div key={log.id} className="flex gap-4">
              {/* Timeline indicator */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-ocean-light flex items-center justify-center">
                  <span className="text-sm font-medium text-ocean">
                    {log.user.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                {index < filteredLogs.length - 1 && (
                  <div className="w-px h-full bg-border mt-2" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">{log.user}</p>
                    <p className={`text-sm font-medium ${getActionColor(log.action)}`}>
                      {log.action}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">{log.details}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {log.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {filteredLogs.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No activity logs found matching your search.
        </div>
      )}
    </div>
  );
}
