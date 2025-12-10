import { Carousel } from "@/components/ui/carousel";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DemoOne() {
  return (
    <div className="">
      <Carousel
        slides={[
          <div
            key={"4"}
            className="border h-full w-full relative overflow-hidden rounded-md bg-card text-card-foreground"
          >
            <div className="w-full h-full overflow-hidden"> 
              <img
                src="/components/slider/AI-text.png" 
                className="object-cover h-full w-full"
              /> 
            </div>
          </div>,
          <div
            key={"1"}
            className="border h-full w-full relative overflow-hidden rounded-md bg-card text-card-foreground"
          >
            <div className="w-full h-full overflow-hidden"> 
              <img
                src="/components/slider/AI-models.png" 
                className="object-cover h-full w-full"
              /> 
            </div>
          </div>,
          <div
            key={"2"}
            className="border h-full w-full relative overflow-hidden rounded-md bg-card text-card-foreground"
          >
            <div className="w-full h-full overflow-hidden"> 
              <img
                src="/components/slider/AI-pricing.png" 
                className="object-cover h-full w-full"
              /> 
            </div>
          </div>,
          <div
            key={"3"}
            className="border h-full w-full relative overflow-hidden rounded-md bg-card text-card-foreground"
          >
            <div className="w-full h-full overflow-hidden"> 
              <img
                src="/components/slider/AI-canvas.png" 
                className="object-cover h-full w-full"
              /> 
            </div>
          </div>, 
          <div
            key={"5"}
            className="border h-full w-full relative overflow-hidden rounded-md bg-card text-card-foreground"
          >
            <div className="w-full h-full overflow-hidden"> 
              <img
                src="/components/slider/AI-feteres.png" 
                className="object-cover h-full w-full"
              /> 
            </div>
          </div>,
        ]}
      />
    </div>
  );
}