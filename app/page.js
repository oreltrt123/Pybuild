import Hero from "@/components/custom/Hero";
import { Button } from "@/components/ui/button";
import DemoOne from "@/components/ui/DemosSction";
import Image from "next/image";

export default function Home() {
  return (
    <div className="mx-auto max-h-1vh overflow-hidden">
      <Hero /> 
      <div className="flex flex-col items-center mt-6">
        <h1 className="flex flex-wrap items-center gap-2 text-codinit-elements-textPrimary justify-center font-display font-bold text-5xl tracking-tight"> 
          <span className="text-codinit-elements-textPrimary">Features Section</span> 
        </h1> 
        <span className="text-black/80 dark:text-white/80 text-center mt-2">
          All the updated features of the site are listed below.
        </span>
      </div>
      <DemoOne />  
    </div>
  );
}
