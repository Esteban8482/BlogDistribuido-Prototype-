'use client';

import { useState, useTransition } from 'react';
import { Download, FileText, Link as LinkIcon, Loader2, BookOpen, Presentation } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Resource } from '@/lib/types';
import { convertFile } from './actions';

interface ResourceSectionProps {
  resources: Resource[];
}

const ICONS = {
  pdf: <FileText className="h-5 w-5" />,
  slide: <Presentation className="h-5 w-5" />,
  reading: <BookOpen className="h-5 w-5" />,
  link: <LinkIcon className="h-5 w-5" />,
};

export function ResourceSection({ resources }: ResourceSectionProps) {
  return (
    <Card className="mt-12">
      <CardHeader>
        <CardTitle className="text-xl font-headline">Resources</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {resources.map((resource) => (
            <ResourceItem key={resource.id} resource={resource} />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function ResourceItem({ resource }: { resource: Resource }) {
  const [targetType, setTargetType] = useState('pdf');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleConvert = () => {
    if (!resource.dataUri) {
      toast({
        variant: 'destructive',
        title: 'Conversion not available',
        description: 'This file cannot be converted.',
      });
      return;
    }

    startTransition(async () => {
      const result = await convertFile(resource.dataUri, targetType);
      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Conversion Failed',
          description: result.error,
        });
      } else if (result.dataUri) {
        // Trigger download
        const link = document.createElement('a');
        link.href = result.dataUri;
        const fileName = `${resource.name.split('.')[0]}.${targetType}`;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast({
          title: 'Conversion Successful',
          description: `${fileName} has been downloaded.`,
        });
      }
    });
  };

  const hasConversion = resource.dataUri;

  return (
    <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 -mx-3 rounded-lg hover:bg-muted/50">
      <div className="flex items-center mb-3 sm:mb-0">
        <div className="text-primary mr-3">{ICONS[resource.type]}</div>
        <span className="font-medium">{resource.name}</span>
      </div>
      <div className="flex items-center space-x-2 w-full sm:w-auto">
        {hasConversion ? (
          <>
            <Select value={targetType} onValueChange={setTargetType}>
              <SelectTrigger className="w-full sm:w-[120px]">
                <SelectValue placeholder="Convert to" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF</SelectItem>
                <SelectItem value="docx">DOCX</SelectItem>
                <SelectItem value="txt">TXT</SelectItem>
              </SelectContent>
            </Select>
            <Button
              size="sm"
              onClick={handleConvert}
              disabled={isPending}
              className="w-full sm:w-auto"
            >
              {isPending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Convert
            </Button>
          </>
        ) : (
          <Button variant="outline" size="sm" asChild>
            <a href={resource.url} target="_blank" rel="noopener noreferrer">
              {resource.type === 'link' ? 'Open Link' : 'Download'}
              <Download className="ml-2 h-4 w-4" />
            </a>
          </Button>
        )}
      </div>
    </li>
  );
}
