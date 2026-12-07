"use client";

import { useState } from "react";
import { HobbyInputBar } from "@/components/HobbyInputBar";
import { IdeaCardStrip } from "@/components/IdeaCardStrip";
import { IdeaResultsList } from "@/components/IdeaResultsList";
import { SideblingLogo } from "@/components/SideblingLogo";
import { DEFAULT_AI_MODEL, type BusinessIdea } from "@/lib/ai-models";

export default function Home() {
  const [hobby, setHobby] = useState("");
  const [selectedModel, setSelectedModel] = useState<string>(DEFAULT_AI_MODEL);
  const [ideas, setIdeas] = useState<BusinessIdea[]>([]);
  const [activeHobby, setActiveHobby] = useState("");
  const [activeModel, setActiveModel] = useState<string>(DEFAULT_AI_MODEL);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateIdeas = async (submittedHobby: string) => {
    setIsLoading(true);
    setError(null);
    setActiveHobby(submittedHobby);
    setActiveModel(selectedModel);

    try {
      const response = await fetch("/api/ideas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hobby: submittedHobby,
          model: selectedModel,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ideas?: BusinessIdea[];
        model?: string;
        hobby?: string;
        error?: string;
      } | null;

      if (!response.ok || !data?.ideas) {
        setIdeas([]);
        setError(data?.error || "Something went wrong while fetching ideas.");
        return;
      }

      setIdeas(data.ideas);
      setActiveHobby(data.hobby ?? submittedHobby);
      setActiveModel(data.model ?? selectedModel);
    } catch {
      setIdeas([]);
      setError("Network error while contacting the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearResults = () => {
    setIdeas([]);
    setError(null);
    setActiveHobby("");
  };

  return (
    <div className="flex min-h-screen w-full flex-col justify-between overflow-x-hidden bg-[#009951] text-white">
      {/* Top Header */}
      <header className="flex w-full items-center justify-between px-6 pt-10 pb-5 sm:px-12 lg:px-24">
        {/* Sidebling Logo Lockup */}
        <SideblingLogo />

        {/* Navigation Links */}
        <nav aria-label="Primary" className="flex items-center gap-7 sm:gap-9">
          <a
            href="#"
            className="text-[15px] font-medium text-white transition-opacity hover:opacity-80"
          >
            Home
          </a>
          <a
            href="#faq"
            className="text-[15px] font-medium text-white/92 transition-opacity hover:opacity-100"
          >
            FAQ
          </a>
          <a
            href="#login"
            className="text-[15px] font-medium text-white/92 transition-opacity hover:opacity-100"
          >
            Login
          </a>
        </nav>
      </header>

      {/* Center Hero & AI Results */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 pb-8">
        <HobbyInputBar
          value={hobby}
          onChange={setHobby}
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          isLoading={isLoading}
          onSubmit={handleGenerateIdeas}
        />

        <IdeaResultsList
          hobby={activeHobby}
          model={activeModel}
          ideas={ideas}
          isLoading={isLoading}
          error={error}
          onClear={handleClearResults}
        />
      </main>

      {/* Bottom Idea Cards Strip */}
      <IdeaCardStrip onSelectQuote={(quote) => setHobby(quote)} />
    </div>
  );
}
