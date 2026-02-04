import { useState } from 'react'
import { Button, Input, Checkbox, Label } from '@/components/ui'

function App() {
  const [checked, setChecked] = useState(false)
  const [inputValue, setInputValue] = useState('')

  return (
    <div className="min-h-screen bg-[var(--background)] p-8">
      <div className="mx-auto max-w-3xl space-y-12">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-3xl font-bold text-[var(--foreground)]">
            RTB Modulor Design System
          </h1>
          <p className="mt-2 text-[var(--muted-foreground)]">
            shadcn/ui 기반 React 컴포넌트 라이브러리
          </p>
        </header>

        {/* Button Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b border-[var(--border)] pb-2">
            Button
          </h2>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button variant="default">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </section>

        {/* Input Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b border-[var(--border)] pb-2">
            Input
          </h2>

          <div className="space-y-4 max-w-md">
            <div className="space-y-2">
              <Label htmlFor="default-input">Default Input</Label>
              <Input
                id="default-input"
                placeholder="Enter text..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="disabled-input">Disabled Input</Label>
              <Input
                id="disabled-input"
                placeholder="Disabled"
                disabled
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="error-input">Error Input</Label>
              <Input
                id="error-input"
                placeholder="Error state"
                error
              />
            </div>
          </div>
        </section>

        {/* Checkbox Section */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b border-[var(--border)] pb-2">
            Checkbox
          </h2>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Checkbox
                id="checkbox-1"
                checked={checked}
                onCheckedChange={(value) => setChecked(value as boolean)}
              />
              <Label htmlFor="checkbox-1">
                Accept terms and conditions
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="checkbox-2" defaultChecked />
              <Label htmlFor="checkbox-2">
                Default checked
              </Label>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="checkbox-3" disabled />
              <Label htmlFor="checkbox-3" className="opacity-50">
                Disabled
              </Label>
            </div>
          </div>
        </section>

        {/* Color Palette Preview */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b border-[var(--border)] pb-2">
            Color Palette
          </h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium mb-2">Primary (RTB Green)</p>
              <div className="flex gap-1">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                  <div
                    key={shade}
                    className="h-10 w-10 rounded"
                    style={{ backgroundColor: `var(--color-primary-${shade})` }}
                    title={`primary-${shade}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Gray</p>
              <div className="flex gap-1">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => (
                  <div
                    key={shade}
                    className="h-10 w-10 rounded border border-[var(--border)]"
                    style={{ backgroundColor: `var(--color-gray-${shade})` }}
                    title={`gray-${shade}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Semantic</p>
              <div className="flex gap-2">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded" style={{ backgroundColor: 'var(--color-success)' }} />
                  <span className="text-sm">Success</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded" style={{ backgroundColor: 'var(--color-error)' }} />
                  <span className="text-sm">Error</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded" style={{ backgroundColor: 'var(--color-warning)' }} />
                  <span className="text-sm">Warning</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded" style={{ backgroundColor: 'var(--color-info)' }} />
                  <span className="text-sm">Info</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default App
