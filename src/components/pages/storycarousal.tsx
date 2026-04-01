// "use client";

// import Image from "next/image";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";
// import SectionWrapper from "../common/section-wrapper";
// import { Button } from "../ui/button";

// const STORIES = [
//   {
//     id: 1,
//     title: "Helping 500+ Children Get Access to Education",
//     image: "/assets/storyimage1.jpg",
//     date: "October 2025",
//     description:
//       "We provided school supplies, uniforms, and learning support to over 500 children in rural communities.",
//     tag: "Education",
//   },
//   {
//     id: 2,
//     title: "Medical Camp Served 2000+ Families",
//     image: "/assets/medicalCamp.webp",
//     date: "September 2025",
//     description:
//       "Free medical checkups and medicines were distributed to underserved communities.",
//     tag: "Health",
//   },
//   {
//     id: 3,
//     title: "10,000 Meals Distributed Across Cities",
//     image: "/assets/meal.jpg",
//     date: "August 2025",
//     description:
//       "Our hunger relief campaign reached thousands of families in need.",
//     tag: "Hunger",
//   },
// ];

// export default function StorySlider() {
//   return (
//     <SectionWrapper>
//       <div className="px-4 sm:px-6">
//         <div >
//           {/* Header */}
//           <div className="mb-6">
//             <p className="text-brand-accent font-bold uppercase text-xs tracking-widest mb-2">
//               Stories & Updates
//             </p>

//             <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-primary">
//               Latest <span className="text-brand-accent">Impact Stories</span>
//             </h2>
//           </div>

//           <Carousel opts={{ align: "start", loop: true }} className="relative">
          
//             <div className="absolute left-2 top-1/2 -translate-y-1/2 z-10 hidden md:block">
//               <CarouselPrevious className="bg-brand-primary text-white hover:bg-brand-accent transition" />
//             </div>

//             <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10 hidden md:block">
//               <CarouselNext className="bg-brand-primary text-white hover:bg-brand-accent transition" />
//             </div>

//             <CarouselContent>
//               {STORIES.map((story) => (
//                 <CarouselItem key={story.id} className="basis-full px-2 sm:px-4">
//                   <article className="bg-white  shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
//                     <div className="relative w-full md:w-auto aspect-4/3 sm:aspect-16/9 md:aspect-auto md:h-full">
//                       <Image
//                         src={story.image}
//                         alt={story.title}
//                         fill
//                         sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
//                         className="object-cover"
//                       />

//                       <div className="absolute inset-0 bg-black/20 pointer-events-none" />

//                       {/* Tag */}
//                       <div className="absolute top-3 left-3 z-10">
//                         <span className="text-xs font-bold px-3 py-1 rounded-full text-white bg-brand-accent">
//                           {story.tag}
//                         </span>
//                       </div>
//                     </div>

//                     {/* Content */}
//                     <div className="p-6 sm:p-8 flex flex-col justify-center">
//                       <p className="text-sm text-gray-400 mb-2">{story.date}</p>

//                       <h3 className="text-xl sm:text-2xl font-bold text-brand-primary mb-3">
//                         {story.title}
//                       </h3>

//                       <p className="text-gray-600 leading-relaxed mb-5 text-sm sm:text-base">
//                         {story.description}
//                       </p>

//                       <div>
//                         <Button
//                           className="w-fit px-5 py-2.5 rounded-full text-white font-semibold
//                         bg-brand-accent hover:bg-brand-accent-hover transition-all active:scale-95 shadow-sm"
//                         >
//                           Read Full Story →
//                         </Button>
//                       </div>
//                     </div>
//                   </article>
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>
//         </div>
//       </div>
//     </SectionWrapper>
//   );
// }

"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SectionWrapper from "../common/section-wrapper";
import { Button } from "../ui/button";

export default function StorySlider() {
  const t = useTranslations(); 
  const STORIES = t.raw("stories") || [];

  return (
    <SectionWrapper>
      <div className="px-4 sm:px-6">
        <div>
          {/* Header */}
          <div className="mb-6">
            <p className="text-brand-accent font-bold uppercase text-xs tracking-widest mb-2">
              {t("storiesSection.label")}
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-primary">
              {t("storiesSection.headingPrefix")}{" "}
              <span className="text-brand-accent">{t("storiesSection.headingAccent")}</span>
            </h2>
          </div>

          <Carousel opts={{ align: "start", loop: true }} className="relative">
            <div className="absolute left-2 top-1/2 -translate-y-1/2 z-10 hidden md:block">
              <CarouselPrevious className="bg-brand-primary text-white hover:bg-brand-accent transition" />
            </div>

            <div className="absolute right-2 top-1/2 -translate-y-1/2 z-10 hidden md:block">
              <CarouselNext className="bg-brand-primary text-white hover:bg-brand-accent transition" />
            </div>

            <CarouselContent>
              {STORIES.map((story: any) => (
                <CarouselItem key={story.id} className="basis-full px-2 sm:px-4">
                  <article className="bg-white shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
                    <div className="relative w-full md:w-auto aspect-4/3 sm:aspect-16/9 md:aspect-auto md:h-full">
                      <Image
                        src={story.image}
                        alt={story.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />

                      <div className="absolute inset-0 bg-black/20 pointer-events-none" />

                      {/* Tag */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="text-xs font-bold px-3 py-1 rounded-full text-white bg-brand-accent">
                          {story.tag}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 sm:p-8 flex flex-col justify-center">
                      <p className="text-sm text-gray-400 mb-2">{story.date}</p>

                      <h3 className="text-xl sm:text-2xl font-bold text-brand-primary mb-3">
                        {story.title}
                      </h3>

                      <p className="text-gray-600 leading-relaxed mb-5 text-sm sm:text-base">
                        {story.description}
                      </p>

                      <div>
                        <Button
                          className="w-fit px-5 py-2.5 rounded-full text-white font-semibold
                        bg-brand-accent hover:bg-brand-accent-hover transition-all active:scale-95 shadow-sm"
                        >
                          {t("storiesSection.readFull")}
                        </Button>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </SectionWrapper>
  );
}