
"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../common/section-wrapper";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button";

export default function ProfessionalCharity() {
  const t = useTranslations(); 
  const causes = t.raw("causess") || []; 

  return (
    <SectionWrapper>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-brand-accent" />
            <span className="text-brand-accent font-bold uppercase tracking-widest text-xs">
              {t("header.howWeHelp")}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-brand-primary">
            {t("header.ourActive")} <span className="text-brand-accent italic">{t("header.causesAccent")}</span>
          </h2>
        </div>

        <p className="text-gray-500 max-w-sm text-sm leading-relaxed border-l border-gray-200 pl-6">
          {t("charity.lead")}
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {causes.map((cause: any, i: number) => {
          const progress =
            (parseInt(String(cause.raised).replace(/[^0-9]/g, "")) /
              parseInt(String(cause.goal).replace(/[^0-9]/g, ""))) * 100 || 0;

          return (
            <motion.div
              key={cause.id ?? i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col"
            >
              <div className="relative h-64 w-full overflow-hidden rounded-2xl mb-6">
                <img
                  src={cause.img}
                  alt={cause.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-brand-primary/30 group-hover:bg-brand-primary/50 transition" />

                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-white px-3 py-1 rounded-full text-[10px] font-bold text-brand-primary">
                    {cause.tag}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-brand-primary mb-3 group-hover:text-brand-accent transition">
                {cause.title}
              </h3>

              {/* Progress */}
              <div className="mb-6">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-gray-400 uppercase">{t("charitys.progressLabel")}</span>
                  <span className="text-brand-accent">{Math.round(progress)}%</span>
                </div>

                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
                    transition={{ duration: 1 }}
                    className="h-full bg-brand-accent"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                <div>
                  <p className="text-[10px] uppercase text-gray-400 font-bold">
                    {t("charitys.raisedOf", { goal: cause.goal })}
                  </p>
                  <p className="text-lg font-black text-brand-primary">{cause.raised}</p>
                </div>

                <Button className="bg-brand-primary text-white px-6 py-2.5 rounded-full text-xs font-bold hover:bg-brand-accent transition active:scale-95">
                  {t("charitys.donate")}
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
