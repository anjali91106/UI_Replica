'use client';
 
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, CircleQuestionMark, Table } from "lucide-react";
import { Card } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const tabs = ["About Me", "Experiences", "Recommended"];

  const [active, setActive] = useState(0);
  const [images, setImages] = useState<string[]>(['/dummyImage.webp', '/dummyImage.webp', '/dummyImage.webp','/dummyImage.webp']);

  // function to handle image addition 
  const handleAddImage = (e: React.ChangeEvent<HTMLInputElement> ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      if(typeof result === 'string'){
        setImages((prev) => [...prev, result]); // push base64 image
      }
    };
    reader.readAsDataURL(file);
  }

  // function to file picker

  const openFilePicker = () => {
    document.getElementById('imageInput')?.click();
  }

  const handleArrowLeft = () => {
    const prevButton = document.querySelector('.previousArrow') as HTMLElement;
    prevButton.click();
  }

  const handleArrowRight = () => {
    const nextButton = document.querySelector('.nextArrow') as HTMLElement;
    nextButton.click();
  }

  return (
    <main className="w-screen h-screen flex bg-zinc-800 text-[#7e7c80]">

  {/* Left side empty (only on laptops and up) */}
  <div className="hidden md:block md:w-1/2"></div>

  {/* Right side content */}
  <div className="w-full md:w-1/2 bg-[#1e1f25] rounded-2xl p-6 shadow-[0_0_10px_rgba(255,255,255,0.05)] flex flex-col gap-6 items-center">

    {/* Upper half content */}
    <div className="bg-[#363537] rounded-2xl p-6 shadow-[0_0_10px_rgba(255,255,255,0.05)] flex flex-col gap-6 w-full">
      {/* Tabs Container */}
      <CircleQuestionMark />
      <div className="relative bg-black rounded-2xl flex p-2">
        {/* Sliding background */}
        <div
          className="absolute top-1 bottom-1 left-1 w-1/3 bg-[#2a2a2e] rounded-xl transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(${active * 100}%)` }}
        />

        {/* Tab buttons */}
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            className={`relative z-10 flex-1 py-2 font-medium text-sm transition-colors duration-300 ${active === index
              ? "text-white"
              : "text-gray-400 hover:text-gray-200"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content section */}
      <Table />
      <div className="bg-[#363537] rounded-2xl p-5 w-full">
        <p className="text-gray-300 text-sm leading-relaxed">
          {active === 0 && <>Lorem ipsum ...</>}
          {active === 1 && <>👩‍💻 Experiences content...</>}
          {active === 2 && <>⭐ Recommended content...</>}
        </p>
      </div>
    </div>

    <div className="w-3/4 bg-[#2a2a2e] h-2"></div>

    {/* Lower half content */}
    <div className="bg-[#1e1f25] rounded-2xl p-5 shadow-[0_0_10px_rgba(255,255,255,0.05)] flex flex-col gap-6 w-full">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CircleQuestionMark className="text-gray-400" />
          <h2 className="text-white bg-black rounded-2xl p-4 pl-10 pr-10 font-semibold text-lg tracking-wide">Gallery</h2>
        </div>

        <input id="imageInput" type="file" accept="image/*" className="hidden" onChange={handleAddImage} />

         <div className="flex">
          <Button onClick={openFilePicker} className="bg-[#6a696b] mr-10 text-white font-medium rounded-full
           px-6 py-2 text-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_6px_rgba(0,0,0,0.3)] 
           hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.5),0_6px_10px_rgba(0,0,0,0.4)] 
           transition-all duration-300 active:translate-y-px active:shadow-[inset_0_2px_2px_rgba(0,0,0,0.5)]"
           >
            + Add Image
          </Button>
          <Button onClick={handleArrowLeft}  className="rounded-4xl m-0 p-3 mr-4 hover:bg-[#232324] focus:bg-gray-400"><ArrowLeft/></Button>
          <Button onClick={handleArrowRight} className="rounded-4xl m-0 p-3 hover:bg-[#232324] focus:bg-gray-400" ><ArrowRight/></Button>
     
         </div>

        </div>

      {/* Carousel section */}
      <div className="relative w-full">
        <Table />
        <Carousel opts={{ align: "start" }}>
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2">
                  <Card className="bg-[#1f1f1f] h-[20vh] rounded-xl transform transition-all duration-500 ease-out hover:scale-110 hover:-rotate-3 hover:bg-[#2a2a2e] hover:shadow-[0_8px_20px_rgba(255,255,255,0.1)] cursor-pointer">
                    <Image src={image} alt={`Uploaded Image ${index + 1}`} width={23} height={23} className="object-contain rounded-md transition-colors duration-300 w-fit h-full p-0 m-auto" />
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Prev / Next Arrows */}
          <CarouselPrevious className="previousArrow hidden" />
          <CarouselNext className="nextArrow hidden"/>
        </Carousel>
      </div>
    </div>

    <div className="w-3/4 bg-[#2a2a2e] h-2"></div>

  </div>
</main>

  );
}
