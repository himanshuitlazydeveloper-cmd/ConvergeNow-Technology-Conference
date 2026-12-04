'use client'

import { useState } from 'react'
import { Drill } from '@/types'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CodeBlock } from '@/components/ui/CodeBlock'
import { CheckCircle2, ExternalLink, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DrillCardProps {
  drill: Drill
  onComplete: (drillKey: Drill['key']) => void
  isCompleted?: boolean
  style?: React.CSSProperties
}

export function DrillCard({ drill, onComplete, isCompleted = false, style }: DrillCardProps) {
  const [showCode, setShowCode] = useState(true)
  const [codeCopied, setCodeCopied] = useState(false)

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(drill.cssExample)
    setCodeCopied(true)
    setTimeout(() => setCodeCopied(false), 2000)
  }

  return (
    <Card className="h-full flex flex-col animate-fade-in" data-testid="drill-card" style={style}>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-lg">{drill.title}</CardTitle>
            <CardDescription>{drill.description}</CardDescription>
          </div>
          {isCompleted && (
            <div className="flex-shrink-0 mt-1 flex items-center gap-1.5 text-success dark:text-green-400">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-sm font-medium">Completed</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col">
        <div className="mb-4">
          <div
            className="relative aspect-video rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            style={{ minHeight: '180px' }}
            data-testid="grid-preview"
          >
            <div
              className="absolute inset-0 p-4"
              dangerouslySetInnerHTML={{ __html: drill.previewHtml }}
            />
            <style dangerouslySetInnerHTML={{ __html: drill.previewCss }} />
          </div>
        </div>

        <div className="flex-1 min-h-0">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300">Worked Example</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowCode(!showCode)}
              className="text-xs h-auto px-2 py-1"
            >
              {showCode ? 'Hide Code' : 'Show Code'}
            </Button>
          </div>

          {showCode && (
            <div className="animate-slide-down" style={{ maxHeight: '300px', overflow: 'auto' }}>
              <CodeBlock
                code={drill.cssExample}
                language="css"
                filename={`${drill.key}.css`}
                showLineNumbers={true}
              />
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter>
        <Button
          onClick={() => onComplete(drill.key)}
          disabled={isCompleted}
          className="w-full"
          size="lg"
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Drill Completed
            </>
          ) : (
            'Mark Drill Complete'
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}