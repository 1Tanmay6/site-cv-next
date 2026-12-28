import RecentWork from "../../components/RecentWork";
import Bulb from "../../components/Bulb";
import Circles from "../../components/Circles";
import PageTitle from "../../components/PageTitle";

import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
const Work = () => {
  return (
    <div className="h-full overflow-y-auto bg-primary/30 pt-44 pb-32 xl:overflow-hidden xl:pt-24 xl:pb-8">
      <PageTitle
        title="Work | Tanmay Patil"
        description="Selected agentic AI and data science work for finance and supply chain."
      />
      <Circles />
      <div className="container mx-auto">
        <div className="flex flex-col gap-y-4">
          {/* text */}
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div className="text-center lg:text-left">
              <motion.h2
                variants={fadeIn("up", 0.1)}
                initial="hidden"
                animate="show"
                exit="hidden"
                className="h2 text-[42px] leading-tight md:text-[58px] xl:mb-2 xl:text-[68px] xl:leading-[1.15]"
              >
                My Work<span className="text-accent">.</span>
              </motion.h2>
              <motion.p
                variants={fadeIn("up", 0.25)}
                initial="hidden"
                animate="show"
                exit="hidden"
                className="mx-auto max-w-3xl text-base leading-relaxed sm:text-lg lg:mx-0 xl:text-lg"
              >
                Selected production AI across finance, supply chain, and
                research.
              </motion.p>
            </div>

            <motion.div
              variants={fadeIn("up", 0.35)}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="flex flex-col items-center gap-4 xl:items-end"
            >
              <div className="flex flex-wrap justify-center gap-2 xl:justify-end">
                {["ICLR 2026", "Agentic AI", "RAG", "HITL"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-accent sm:text-[11px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center text-sm transition-all duration-300 gap-x-2 text-accent hover:gap-x-3 sm:text-base"
              >
                Let&apos;s talk
                <BsArrowRight aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
          {/* Recent work */}
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="w-full"
          >
            <RecentWork />
          </motion.div>
        </div>
      </div>
      <Bulb />
    </div>
  );
};

export default Work;
