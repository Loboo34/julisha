'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Ticket, ArrowRight, MapPin, Globe, EyeOff } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  recentSubmissions,
  statusMeta,
  categories,
} from '@/lib/queries/portal-data';
import { cn } from '@/lib/utils';

export default function TrackPage() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);

  const results = query
    ? recentSubmissions.filter(
        (s) =>
          s.id.toLowerCase().includes(query.toLowerCase()) ||
          s.subject.toLowerCase().includes(query.toLowerCase())
      )
    : recentSubmissions;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Badge
          variant="secondary"
          className="w-fit gap-1.5 border-primary/20 bg-primary-subtle py-1 pl-2 pr-3 text-primary"
        >
          <Ticket className="h-3.5 w-3.5" />
          Track a grievance
        </Badge>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Check the status of your submission
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          Enter your tracking ID or search by keyword. Recent submissions are
          shown below.
        </p>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Enter tracking ID (e.g. GRV-2048) or keyword…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearched(true);
            }}
            className="pl-9"
            aria-label="Search grievances"
          />
        </div>
        <Button className="gap-1.5">
          <Search className="h-4 w-4" />
          Search
        </Button>
      </div>

      {/* Results */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            {searched && query
              ? `${results.length} result${results.length === 1 ? '' : 's'}`
              : 'Recent submissions'}
          </h2>
        </div>

        {results.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center gap-3 py-12 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <Search className="h-5 w-5" />
              </span>
              <p className="text-sm font-medium text-foreground">
                No grievances found
              </p>
              <p className="text-sm text-muted-foreground">
                Try a different tracking ID or keyword.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="flex flex-col gap-3">
            {results.map((sub, i) => {
              const cat = categories.find((c) => c.id === sub.category);
              const status = statusMeta[sub.status];
              return (
                <motion.div
                  key={sub.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Card className="transition-all duration-300 hover:border-primary/30 hover:shadow-raised">
                    <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                      <div className="flex flex-1 flex-col gap-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-foreground">
                            {sub.id}
                          </span>
                          <span
                            className={cn(
                              'rounded-full px-2 py-0.5 text-2xs font-semibold',
                              status.className
                            )}
                          >
                            {status.label}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-foreground">
                          {sub.subject}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {sub.ward}
                          </span>
                          <span className="flex items-center gap-1">
                            <Globe className="h-3 w-3" />
                            {sub.language.toUpperCase()}
                          </span>
                          {sub.anonymous && (
                            <span className="flex items-center gap-1">
                              <EyeOff className="h-3 w-3" />
                              Anonymous
                            </span>
                          )}
                          <span>{cat?.label ?? 'Other'}</span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-1.5 self-start sm:self-center"
                      >
                        View
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
