import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import ScrollReveal from "./scroll-reveal";

interface Statistics {
  gamesPlayed: number;
  hoursPlayed: number;
  saveStates: number;
  achievements: number;
}

export default function StatisticsSection() {
  const { data: stats, isLoading } = useQuery<Statistics>({
    queryKey: ["/api/statistics"],
  });

  const statisticsData = [
    {
      value: stats?.gamesPlayed || 0,
      label: "Games Played",
      color: "text-sky-blue",
    },
    {
      value: stats?.hoursPlayed || 0,
      label: "Hours Played",
      color: "text-accent-blue",
    },
    {
      value: stats?.saveStates || 0,
      label: "Save States",
      color: "text-sky-blue",
    },
    {
      value: stats?.achievements || 0,
      label: "Achievements",
      color: "text-accent-blue",
    },
  ];

  if (isLoading) {
    return (
      <section className="py-16 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="glass-effect rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-8 bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-700 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="glass-effect rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {statisticsData.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <motion.div
                    className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 1 }}
                  >
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ 
                        delay: index * 0.2 + 0.8,
                        duration: 2,
                      }}
                    >
                      {stat.value.toLocaleString()}
                    </motion.span>
                  </motion.div>
                  <div className="text-gray-300">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Background decoration */}
      <motion.div
        className="absolute -top-10 -left-10 w-40 h-40 bg-sky-blue opacity-10 rounded-full"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-10 -right-10 w-32 h-32 bg-accent-blue opacity-10 rounded-full"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
    </section>
  );
}
