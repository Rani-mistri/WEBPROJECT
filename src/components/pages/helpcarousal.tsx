// 'use client';

// import Image from 'next/image';
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";
// import { Card, CardContent } from "@/components/ui/card";
// import { CAUSES } from '@/lib/staticData/charity';
// import { Button } from '../ui/button';
// import SectionWrapper from '../common/section-wrapper';


// export default function CharityLanding() {
//   return (
//     <SectionWrapper>
//       <div className="relative overflow-hidden text-left">
//         <div className="lg:flex lg:items-center lg:gap-8">

//           {/* left part */}

          // <div className="lg:w-1/3">
          //   <h1 className="text-3xl font-bold leading-tight text-brand-primary">
          //     How do you want to{" "}
          //     <span className="text-brand-accent">
          //       help children
          //     </span>{" "}
          //     today?
          //   </h1>

//             <p className="mt-6 text-gray-600 leading-relaxed">
//               Your smallest contribution makes a big difference to children's lives.
//               We count on the generosity of people like you.
//             </p>


// <Button className="mt-8 flex items-center gap-2 rounded-full px-8 py-3 font-semibold text-white 
//   bg-brand-accent
//   transition-all duration-300 
//   hover:bg-[#e14c79] hover:scale-105 shadow-lg shadow-pink-400/50
//   active:scale-95 justify-center animate-bounce">
//   Donate Now
// </Button>
//           </div>

//           {/* Right part */}
//           <div className="lg:w-2/3 mt-10 lg:mt-0 flex justify-center">
//             <Carousel
//               opts={{ align: "start", loop: true }}
//               className=" w-full max-w-85 md:max-w-xl lg:max-w-2xl"
//             >

// {/* Arrows */}
// <div className="hidden md:flex flex-col absolute gap-2 top-1/2 -left-6  -translate-y-1/2 z-5">
//   <CarouselPrevious className="bg-brand-primary h-10 w-10 text-white hover:bg-brand-accent static translate-y-0" />
//   <CarouselNext className="bg-brand-primary  h-10 w-10 text-white hover:bg-brand-accent static translate-y-0" />
// </div>


//               <CarouselContent className='relative'>
//                 {CAUSES.map((cause) => (
//                   <CarouselItem key={cause.id} className="md:basis-1/2 lg:basis-2/3">
//                     <div className="p-2">

//                       <Card className="overflow-hidden border border-gray-100 shadow-sm rounded-2xl pt-0 
//                         hover:shadow-lg transition-all duration-300 bg-white">
//                         <CardContent className="p-0">
//                           <div className="relative">
//                             <Image
//                               src={cause.image}
//                               alt={cause.title}
//                               width={400}
//                               height={300}
//                               className="w-full h-52 object-cover"

//                             />
//                             {/* overlay */}
//                             <div className="absolute inset-0 bg-black/20" />
//                           </div>


//                           <div className="p-5 text-center">
//                             <h3 className="text-xl font-semibold text-brand-primary">
//                               {cause.title}
//                             </h3>
//                             <p className="text-sm text-gray-600 mt-1">
//                               {cause.description}
//                             </p>

// <Button className="mt-4 text-sm font-medium text-brand-accent bg-transparent hover:bg-transparent hover:underline">
//   Learn More →
// </Button>
//                           </div>

//                         </CardContent>
//                       </Card>

//                     </div>
//                   </CarouselItem>
//                 ))}
//               </CarouselContent>
//             </Carousel>
//           </div>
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
  CarouselPrevious
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "../ui/button";
import SectionWrapper from "../common/section-wrapper";

export default function CharityLanding() {
  // adjust namespace if you're using one (e.g. useTranslations('common'))
  const t = useTranslations();
  const causes = t.raw("causes") || [];

  return (
    <SectionWrapper>
      <div className="relative overflow-hidden text-left">
        <div className="lg:flex lg:items-center lg:gap-8">
          {/* left part */}
          <div className="lg:w-1/3">
            <h1 className="text-3xl font-bold leading-tight text-brand-primary">
              {t("charity.headingPrefix")}{" "}
              <span className="text-brand-accent">{t("charity.headingAccent")}</span>{" "}
              {t("charity.headingSuffix")}
            </h1>

            <p className="mt-6 text-gray-600 leading-relaxed">
              {t("charity.lead")}
            </p>

            <Button className="mt-8 flex items-center gap-2 rounded-full px-8 py-3 font-semibold text-white 
              bg-brand-accent
              transition-all duration-300 
              hover:bg-[#e14c79] hover:scale-105 shadow-lg shadow-pink-400/50
              active:scale-95 justify-center animate-bounce">
              {t("charity.donate")}
            </Button>
          </div>

          {/* right part (uses causes array as before) */}
          <div className="lg:w-2/3 mt-10 lg:mt-0 flex justify-center">
            <Carousel opts={{ align: "start", loop: true }} className=" w-full max-w-85 md:max-w-xl lg:max-w-2xl">
              <div className="hidden md:flex flex-col absolute gap-2 top-1/2 -left-6 -translate-y-1/2 z-5">
                <CarouselPrevious className="bg-brand-primary h-10 w-10 text-white hover:bg-brand-accent static translate-y-0" />
                <CarouselNext className="bg-brand-primary h-10 w-10 text-white hover:bg-brand-accent static translate-y-0" />
              </div>

              <CarouselContent className="relative">
                {causes.map((cause: any) => (
                  <CarouselItem key={cause.id} className="md:basis-1/2 lg:basis-2/3">
                    <div className="p-2">
                      <Card className="overflow-hidden border border-gray-100 shadow-sm rounded-2xl pt-0 hover:shadow-lg transition-all duration-300 bg-white">
                        <CardContent className="p-0">
                          <div className="relative">
                            <Image src={cause.image} alt={cause.title} width={400} height={300} className="w-full h-52 object-cover" />
                            <div className="absolute inset-0 bg-black/20" />
                          </div>

                          <div className="p-5 text-center">
                            <h3 className="text-xl font-semibold text-brand-primary">{cause.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{cause.description}</p>

                            <Button className="mt-4 text-sm font-medium text-brand-accent bg-transparent hover:bg-transparent hover:underline">
                              {t("charity.learnMore")}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}