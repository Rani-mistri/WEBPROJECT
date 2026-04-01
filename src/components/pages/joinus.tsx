
// "use client";

// import { motion } from "framer-motion";
// import { useState } from "react";
// import SectionWrapper from "../common/section-wrapper";
// import { Button } from "../ui/button";
// import Image from "next/image";
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

// const faqs = [
//   { id: "1", q: "How can I volunteer?", a: "Fill the form and our team will contact you." },
//   {id:"2", q: "Can I donate monthly?", a: "Yes, recurring donations are supported." },
//   { id:"3",q: "Where does my donation go?", a: "It supports education, health, and food programs." },
// ];

// export default function JoinUsSplit() {
//   const [open, setOpen] = useState<number | null>(null);

//   return (
//     <SectionWrapper>

//       <motion.div
//         initial={{ opacity: 0, y: 10 }}
//         animate={{ opacity: 1, y: 0 }}
//         className=" bg-white rounded-xl shadow-sm border overflow-hidden grid md:grid-cols-2"
//       >

//         {/* LEFT part */}
//         <div className="hidden md:block relative">
//           <Image
//             src="/assets/join us.jpg"
//             alt="Join us"
//             className="w-full h-full object-cover"
//             fill
//             sizes="400"
//             loading="eager"
//           />

//           {/* Overlay */}
//           <div className="absolute inset-0 bg-brand-primary/40" />

//           <div className="absolute bottom-6 left-6 right-6 text-white">
//             <h2 className="text-xl font-semibold mb-2">
//               Together, we can make a difference
//             </h2>
//             <p className="text-sm text-white/80">
//               Join our mission to support children and communities.
//             </p>
//           </div>
//         </div>

//         {/* RIGHT Part */}
//         <div className="p-6">

//           {/* Header */}
//           <div className="mb-5">
//             <h1 className="text-xl font-semibold text-brand-primary">
//               Join Us
//             </h1>
//             <p className="text-xs text-gray-500">
//               Volunteer, donate or contact us.
//             </p>
//           </div>

//           {/* Buttons */}
//           <div className="flex gap-2 mb-5">
//             <Button className="flex-1 bg-brand-accent text-white py-2 rounded-md text-sm hover:bg-brand-accent-hover transition">
//               Volunteer
//             </Button>
//             <button className="flex-1 bg-brand-primary text-white py-2 rounded-md text-sm hover:bg-brand-accent transition">
//               Donate
//             </button>
//           </div>

//           {/* Form */}
//           <div className="space-y-3 mb-5">
//             <input
//               type="text"
//               placeholder="Name"
//               className="w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:border-brand-accent"
//             />
//             <input
//               type="email"
//               placeholder="Email"
//               className="w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:border-brand-accent"
//             />
//             <textarea
//               placeholder="Message"
//               rows={3}
//               className="w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:border-brand-accent"
//             />
//             <Button className="w-full bg-brand-accent text-white py-2 rounded-md text-sm hover:bg-brand-accent-hover transition">
//               Send
//             </Button>
//           </div>

//           {/* Accordion */}
//           <Accordion
//       type="single"
//       collapsible
//       defaultValue="1"
//       className="max-w-lg"
//     >
//       {faqs.map((item) => (
//         <AccordionItem key={item.id} value={item.id}>
//           <AccordionTrigger>{item. q}</AccordionTrigger>
//           <AccordionContent>{item.a}</AccordionContent>
//         </AccordionItem>
//       ))}
//     </Accordion>
//         </div>

//       </motion.div>
//     </SectionWrapper>
//   );
// }

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionWrapper from "../common/section-wrapper";
import { Button } from "../ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";
import { useTranslations } from "next-intl";

export default function JoinUsSplit() {
  const [open, setOpen] = useState<number | null>(null);
  const t = useTranslations(); // reads top-level common.json
  const faqs = t.raw("join.faqs") || [];

  return (
    <SectionWrapper>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className=" bg-white rounded-xl shadow-sm border overflow-hidden grid md:grid-cols-2"
      >
        {/* LEFT part */}
        <div className="hidden md:block relative">
          <Image
            src="/assets/join us.jpg"
            alt={t("join.leftTitle")}
            className="w-full h-full object-cover"
            fill
            sizes="400"
            loading="eager"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-brand-primary/40" />

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h2 className="text-xl font-semibold mb-2">{t("join.leftTitle")}</h2>
            <p className="text-sm text-white/80">{t("join.leftLead")}</p>
          </div>
        </div>

        {/* RIGHT Part */}
        <div className="p-6">
          {/* Header */}
          <div className="mb-5">
            <h1 className="text-xl font-semibold text-brand-primary">{t("join.heading")}</h1>
            <p className="text-xs text-gray-500">{t("join.subheading")}</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 mb-5">
            <Button className="flex-1 bg-brand-accent text-white py-2 rounded-md text-sm hover:bg-brand-accent-hover transition">
              {t("join.buttons.volunteer")}
            </Button>
            <button className="flex-1 bg-brand-primary text-white py-2 rounded-md text-sm hover:bg-brand-accent transition">
              {t("join.buttons.donate")}
            </button>
          </div>

          {/* Form */}
          <div className="space-y-3 mb-5">
            <input
              type="text"
              placeholder={t("join.form.placeholder.name")}
              className="w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:border-brand-accent"
            />
            <input
              type="email"
              placeholder={t("join.form.placeholder.email")}
              className="w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:border-brand-accent"
            />
            <textarea
              placeholder={t("join.form.placeholder.message")}
              rows={3}
              className="w-full border px-3 py-2 rounded-md text-sm focus:outline-none focus:border-brand-accent"
            />
            <Button className="w-full bg-brand-accent text-white py-2 rounded-md text-sm hover:bg-brand-accent-hover transition">
              {t("join.buttons.send")}
            </Button>
          </div>

          {/* Accordion */}
          <Accordion   className="max-w-lg">
            {faqs.map((item:any) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}