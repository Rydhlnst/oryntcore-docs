import { ArrowRight, CircleDot } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  adaptiveInfrastructureRequires,
  autonomousCoordinationAlignments,
  coreThemes,
  ecosystemCommitmentHighlights,
  futureRequirements,
  infrastructurePrinciples,
  machineNativeExecutionCapabilities,
  metadataRows,
  openingCoordinates,
  participationEnvironments,
  shiftEvolution,
} from "@/data/orynt-thesis";

import { PrincipleCard } from "./principle-card";
import { SectionHeading } from "./section-heading";
import { ThesisCard } from "./thesis-card";

export function OryntMainContent() {
  return (
    <article className="mx-auto w-full max-w-4xl space-y-16 py-8 md:py-12">
      <section className="space-y-6" id="top">
        <Badge className="border-border uppercase tracking-[0.2em]">ORYNT</Badge>
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Adaptive Liquidity Infrastructure for Autonomous Finance
          </h1>
          <p className="text-base text-muted-foreground md:text-lg">Research Thesis - v0.2</p>
        </div>
        <p className="max-w-3xl text-base leading-7 text-muted-foreground">
          ORYNT explores adaptive liquidity infrastructure designed for autonomous finance as an
          evolving coordination layer for intelligent capital systems.
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge>Research Thesis</Badge>
          <Badge>v0.2</Badge>
          <Badge>Autonomous Finance</Badge>
          <Badge>Adaptive Liquidity</Badge>
        </div>
      </section>

      <section className="space-y-6">
        <Card className="border-border bg-card/70 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Metadata</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {metadataRows.map(([field, value]) => (
                <div key={field} className="grid gap-2 text-sm md:grid-cols-[180px_1fr]">
                  <p className="text-muted-foreground">{field}</p>
                  <p className="text-foreground">{value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator />

      <section className="space-y-5">
        <SectionHeading id="opening-statement" title="Opening Statement" />
        <ThesisCard>
          <div className="space-y-4">
            <p>Markets were originally designed around human participation.</p>
            <p>The next financial layer will increasingly coordinate:</p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {openingCoordinates.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CircleDot className="mt-1 h-3.5 w-3.5 text-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              Intelligent systems are evolving from passive computation into active economic
              participants.
            </p>
            <p>
              Static liquidity environments, fragmented coordination systems, and outdated execution
              architectures are no longer sufficient for evolving decentralized financial systems.
            </p>
            <p>
              ORYNT explores adaptive infrastructure designed to coordinate liquidity, participation,
              execution, and evolving decentralized interaction environments.
            </p>
          </div>
        </ThesisCard>
      </section>

      <section className="space-y-5">
        <SectionHeading id="the-shift" title="The Shift" />
        <p className="max-w-3xl text-base leading-7 text-muted-foreground">
          Financial infrastructure evolves in cycles.
        </p>
        <Card className="border-border bg-card/70 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Evolution of Financial Infrastructure</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2 text-sm text-muted-foreground">
              {shiftEvolution.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <ArrowRight className="mt-1 h-3.5 w-3.5 text-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
        <Card className="border-border bg-card/70 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Participation Environments Becoming</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {participationEnvironments.map((item) => (
                <Badge key={item} className="border-border px-3 py-1.5 text-sm">
                  {item}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-6">
        <SectionHeading
          id="adaptive-liquidity-infrastructure"
          title="Adaptive Liquidity Infrastructure"
        />
        <p className="max-w-3xl text-base leading-7 text-muted-foreground">
          ORYNT explores adaptive liquidity environments designed to evolve alongside changing
          market conditions and distributed capital behavior.
        </p>
        <Card className="border-border bg-card/70 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Adaptive Infrastructure Requires</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {adaptiveInfrastructureRequires.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CircleDot className="mt-1 h-3.5 w-3.5 text-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-6">
        <SectionHeading id="machine-native-execution" title="Machine-Native Execution" />
        <p className="max-w-3xl text-base leading-7 text-muted-foreground">
          ORYNT explores machine-native execution environments capable of supporting:
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {machineNativeExecutionCapabilities.map((item) => (
            <Card key={item} className="border-border bg-card/70 shadow-none">
              <CardContent className="p-5">
                <p className="text-sm text-foreground">{item}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <ThesisCard className="border-border bg-muted/35 shadow-none">
          <p className="text-foreground">
            Objective: infrastructure capable of supporting machine-native interaction at scale.
          </p>
        </ThesisCard>
      </section>

      <section className="space-y-6">
        <SectionHeading id="autonomous-coordination" title="Autonomous Coordination" />
        <p className="max-w-3xl text-base leading-7 text-muted-foreground">
          ORYNT explores autonomous coordination infrastructure designed to align:
        </p>
        <Card className="border-border bg-card/70 shadow-none">
          <CardContent className="pt-6">
            <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {autonomousCoordinationAlignments.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <ArrowRight className="mt-1 h-3.5 w-3.5 text-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <p className="max-w-3xl text-base leading-7 text-muted-foreground">
          Future financial systems require coordinated infrastructure capable of adapting in real
          time.
        </p>
      </section>

      <section className="space-y-6">
        <SectionHeading id="infrastructure-principles" title="Infrastructure Principles" />
        <div className="grid gap-4 md:grid-cols-2">
          {infrastructurePrinciples.map((principle) => (
            <PrincipleCard key={principle.title} title={principle.title} body={principle.body} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <SectionHeading id="ecosystem-alignment" title="Ecosystem Alignment" />
        <p className="max-w-3xl text-base leading-7 text-muted-foreground">
          ORYNT remains focused on long-term infrastructure development and ecosystem continuity.
        </p>
        <Card className="border-border bg-card/70 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">On-Chain Commitment</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {ecosystemCommitmentHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CircleDot className="mt-1 h-3.5 w-3.5 text-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="border-border bg-card/70 shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Core Themes to Preserve</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {coreThemes.map((theme) => (
                <Badge key={theme} className="border-border px-3 py-1.5 text-sm normal-case">
                  {theme}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-5 pb-4">
        <SectionHeading id="closing-statement" title="Closing Statement" />
        <ThesisCard className="border-border bg-muted/35 shadow-none">
          <div className="space-y-3 text-foreground">
            <p>Static infrastructure cannot support adaptive capital systems.</p>
            <p>
              Future decentralized financial environments require coordinated infrastructure layers
              capable of evolving alongside:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {futureRequirements.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CircleDot className="mt-1 h-3.5 w-3.5 text-foreground" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="font-medium">ORYNT explores adaptive infrastructure for autonomous finance.</p>
          </div>
        </ThesisCard>
      </section>
    </article>
  );
}
