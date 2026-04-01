// 'use client'

// import React from 'react';
// import { motion } from 'framer-motion';
// import {
//   Users,
//   GraduationCap,
//   Utensils,
//   HeartHandshake,
//   Hammer
// } from "lucide-react";
// import SectionWrapper from '../common/section-wrapper';

// const impactData = [
//   {
//     id: 1,
//     icon: <Users size={36} />,
//     value: "22,63,435",
//     title: "Children Reached",
//     description:
//       "We have impacted over 22 lakh children across multiple regions through education, healthcare, and protection programs.",
//     subtext: "*Includes children across rural and urban communities.",
//   },
//   {
//     id: 2,
//     icon: <GraduationCap size={36} />,
//     value: "95%",
//     title: "Access to Education",
//     description:
//       "95% of children in our project areas are now enrolled in school and receiving consistent quality education.",
//     subtext: "*Focused on long-term learning outcomes.",
//   },
//   {
//     id: 3,
//     icon: <Utensils size={36} />,
//     value: "98%",
//     title: "Nutrition Support",
//     description:
//       "Children receive balanced meals and essential nutrition through our daily feeding and awareness programs.",
//     subtext: "*Only 2% remain undernourished.",
//   },
//   {
//     id: 4,
//     icon: <HeartHandshake size={36} />,
//     value: "99%",
//     title: "Girls Empowerment",
//     description:
//       "We empower adolescent girls through education, health awareness, and equal opportunity initiatives.",
//     subtext: "*Promoting dignity and independence.",
//   },
//   {
//     id: 5,
//     icon: <Hammer size={36} />,
//     value: "85%",
//     title: "Child Labor Reduction",
//     description:
//       "Reduction in child labor through awareness campaigns, education access, and family support programs.",
//     subtext: "*Helping children stay in school.",
//   },
// ];

// const containerVariants = {
//   hidden: { opacity: 0 },
//   visible: {
//     opacity: 1,
//     transition: { staggerChildren: 0.2 },
//   },
// };

// const cardVariants = {
//   hidden: { opacity: 0, y: 30 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { type: "spring", stiffness: 100, damping: 12 }as const
//   },
// };

// export default function ImpactReport() {
//   return (
//     <SectionWrapper>
    
//         <h1 className="text-3xl md:text-4xl font-bold text-brand-primary mb-10">
//           This is the impact{" "}
//           <span className="text-brand-accent italic">you</span>{" "}
//           helped us achieve in 2024-25
//         </h1>

//         {/* Cards */}
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           className="grid grid-cols-1 md:grid-cols-6 gap-8"
//         >

//           {impactData.slice(0, 3).map((item) => (
//             <motion.div key={item.id} variants={cardVariants} className="md:col-span-2">
//               <StatCard item={item} />
//             </motion.div>
//           ))}

//           <motion.div variants={cardVariants} className="md:col-span-2 md:col-start-2">
//             <StatCard item={impactData[3]} />
//           </motion.div>

//           <motion.div variants={cardVariants} className="md:col-span-2">
//             <StatCard item={impactData[4]} />
//           </motion.div>

//         </motion.div>
//     </SectionWrapper>
//   );
// }

// const StatCard = ({ item }: { item: any}) => (
//   <div className="bg-white rounded-2xl p-8 border border-gray-100 
//     flex flex-col items-center text-center h-full
//     shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300">

  
//     <div className="w-14 h-14 flex items-center justify-center 
//       rounded-full bg-brand-accent/10 text-brand-accent mb-5">
//       {item.icon}
//     </div>


//     <h2 className="text-3xl font-black text-brand-accent mb-2">
//       {item.value}
//     </h2>


//     <h3 className="text-lg font-semibold text-brand-primary mb-3">
//       {item.title}
//     </h3>

  
//     <p className="text-sm text-gray-600 leading-relaxed mb-4">
//       {item.description}
//     </p>

  
//     <p className="text-xs text-gray-400 italic border-t pt-3 w-full">
//       {item.subtext}
//     </p>

//   </div>
// );

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  GraduationCap,
  Utensils,
  HeartHandshake,
  Hammer
} from 'lucide-react';
import SectionWrapper from '../common/section-wrapper';
import { useTranslations } from 'next-intl';

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users size={36} />,
  GraduationCap: <GraduationCap size={36} />,
  Utensils: <Utensils size={36} />,
  HeartHandshake: <HeartHandshake size={36} />,
  Hammer: <Hammer size={36} />
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 12 } as const
  }
};

export default function ImpactReport() {
  const t = useTranslations(); // expects messages from common.json
  const impactData: any[] = t.raw('impact.impactData') || [];

  return (
    <SectionWrapper>
      <h1 className="text-3xl md:text-4xl font-bold text-brand-primary mb-10">
        {t('impact.headingPrefix')}{' '}
        <span className="text-brand-accent italic">{t('impact.headingAccent')}</span>{' '}
        {t('impact.headingSuffix')}
      </h1>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        className="grid grid-cols-1 md:grid-cols-6 gap-8"
      >
        {impactData.slice(0, 3).map((item) => (
          <motion.div key={item.id} variants={cardVariants} className="md:col-span-2">
            <StatCard item={item} icon={iconMap[item.icon]} />
          </motion.div>
        ))}

        <motion.div variants={cardVariants} className="md:col-span-2 md:col-start-2">
          <StatCard item={impactData[3]} icon={iconMap[impactData[3]?.icon]} />
        </motion.div>

        <motion.div variants={cardVariants} className="md:col-span-2">
          <StatCard item={impactData[4]} icon={iconMap[impactData[4]?.icon]} />
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}

const StatCard = ({ item, icon }: { item: any; icon: React.ReactNode }) => (
  <div
    className="bg-white rounded-2xl p-8 border border-gray-100 
    flex flex-col items-center text-center h-full
    shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300"
  >
    <div className="w-14 h-14 flex items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent mb-5">
      {icon}
    </div>

    <h2 className="text-3xl font-black text-brand-accent mb-2">{item.value}</h2>

    <h3 className="text-lg font-semibold text-brand-primary mb-3">{item.title}</h3>

    <p className="text-sm text-gray-600 leading-relaxed mb-4">{item.description}</p>

    <p className="text-xs text-gray-400 italic border-t pt-3 w-full">{item.subtext}</p>
  </div>
);