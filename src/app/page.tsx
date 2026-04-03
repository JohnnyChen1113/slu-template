import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-mono text-sm font-bold">S</span>
            </div>
            <span className="font-heading text-lg font-semibold text-foreground">SLU Template</span>
          </div>
          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#design" className="hover:text-foreground transition-colors">Design System</a>
            <a href="#components" className="hover:text-foreground transition-colors">Components</a>
            <a href="https://github.com/JohnnyChen1113/slu-template" className="hover:text-foreground transition-colors">GitHub</a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-4xl px-6 py-20 text-center">
          <Badge variant="secondary" className="mb-4">Open Source &middot; MIT License</Badge>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            SLU Template
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A clean, academic-style Next.js template inspired by Saint Louis University&apos;s design language.
            Built with shadcn/ui, Tailwind CSS 4, and beautiful typography.
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <Button size="lg">Get Started</Button>
            <Button variant="outline" size="lg">Documentation</Button>
          </div>
        </section>

        <Separator className="mx-auto max-w-4xl" />

        {/* Design System */}
        <section id="design" className="mx-auto max-w-4xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Design System</p>
          <h2 className="text-2xl font-bold text-foreground mb-8">Academic Minimal</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Typography</CardTitle>
                <CardDescription>Three-font system for academic clarity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="font-heading text-xl font-semibold">Source Serif 4</p>
                  <p className="text-sm text-muted-foreground">Headings &mdash; academic, authoritative</p>
                </div>
                <div>
                  <p className="text-base font-medium">Inter</p>
                  <p className="text-sm text-muted-foreground">Body text &mdash; clean, highly readable</p>
                </div>
                <div>
                  <p className="font-mono text-sm">JetBrains Mono</p>
                  <p className="text-sm text-muted-foreground">Code &mdash; precise, technical</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Principles</CardTitle>
                <CardDescription>Design guidelines for consistency</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className="space-y-2 text-sm">
                  <li><strong>1.</strong> White backgrounds, dark text (contrast &ge; 7:1)</li>
                  <li><strong>2.</strong> One accent color (SLU Blue) for actions</li>
                  <li><strong>3.</strong> Serif headings for academic authority</li>
                  <li><strong>4.</strong> Monospace for technical data</li>
                  <li><strong>5.</strong> Generous whitespace, no clutter</li>
                </ol>
              </CardContent>
            </Card>
          </div>

          {/* Color Swatches */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Color Palette</h3>
            <div className="flex flex-wrap gap-4">
              {[
                { name: "SLU Blue", color: "#003DA5", token: "--primary" },
                { name: "Blue Tint", color: "#f0f4fa", token: "--accent" },
                { name: "Background", color: "#ffffff", token: "--background" },
                { name: "Text", color: "#1a1a2e", token: "--foreground" },
                { name: "Secondary", color: "#4a4a6a", token: "--muted-foreground" },
                { name: "Border", color: "#e2e5eb", token: "--border" },
                { name: "Success", color: "#0f7b3f", token: "--success" },
                { name: "Destructive", color: "#c41e3a", token: "--destructive" },
              ].map(({ name, color, token }) => (
                <div key={name} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-12 h-12 rounded-lg border border-border"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-xs font-medium text-foreground">{name}</span>
                  <span className="text-[10px] font-mono text-muted-foreground">{token}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Separator className="mx-auto max-w-4xl" />

        {/* Components Demo */}
        <section id="components" className="mx-auto max-w-4xl px-6 py-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Components</p>
          <h2 className="text-2xl font-bold text-foreground mb-8">Built-in Examples</h2>

          {/* Buttons */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-4">Buttons</h3>
            <div className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
          </div>

          {/* Form Example */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-4">Form</h3>
            <Card>
              <CardHeader>
                <CardTitle>Example Form</CardTitle>
                <CardDescription>A sample form with SLU academic styling</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="organism">Organism</Label>
                    <Input id="organism" placeholder="Homo sapiens" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="assembly">Assembly</Label>
                    <Input id="assembly" placeholder="GRCh38.p14" className="font-mono" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accession">NCBI Accession</Label>
                  <div className="flex gap-2">
                    <Input id="accession" placeholder="GCF_000001405.40" className="font-mono" />
                    <Button>Fetch</Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Enter an NCBI assembly accession or paste a full URL
                  </p>
                </div>
                <div className="space-y-2">
                  <Label>Circular Sequences</Label>
                  <div className="flex items-center gap-2">
                    <Input defaultValue="MT" className="font-mono border-success/50 bg-success-foreground" />
                    <Badge variant="outline" className="text-success border-success/30 whitespace-nowrap">
                      Auto-detected
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Badges */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-4">Badges</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>

          {/* Info Box */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-4">Info Box</h3>
            <div className="bg-accent border-l-3 border-primary rounded-r-md px-4 py-3 text-sm text-muted-foreground">
              This package will remain in the temporary repository for <strong className="text-foreground">14 days</strong>.
              Download a local copy for permanent use.
            </div>
          </div>

          {/* Code Block */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-4">Code Block</h3>
            <div className="bg-secondary border border-border rounded-lg p-4 font-mono text-sm leading-relaxed overflow-x-auto">
              <span className="text-muted-foreground">install.packages</span>(
              <span className="text-primary">&quot;BSgenome.Hsapiens.NCBI.GRCh38&quot;</span>,<br />
              &nbsp;&nbsp;repos = <span className="text-primary">&quot;https://autobsgenome.pages.dev/repo&quot;</span><br />
              )
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-4xl px-6 py-8 text-center text-sm text-muted-foreground">
          <p>SLU Template &mdash; Academic-style Next.js starter</p>
          <p className="mt-1">
            Built with{" "}
            <a href="https://nextjs.org" className="text-primary hover:underline">Next.js</a>,{" "}
            <a href="https://ui.shadcn.com" className="text-primary hover:underline">shadcn/ui</a>, and{" "}
            <a href="https://tailwindcss.com" className="text-primary hover:underline">Tailwind CSS</a>.
            Inspired by <a href="https://www.slu.edu" className="text-primary hover:underline">Saint Louis University</a>.
          </p>
        </div>
      </footer>
    </div>
  );
}
