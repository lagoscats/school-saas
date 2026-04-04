import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const SuperAdminDashboard = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      
      <Card>
        <CardContent>
          <h2 className="text-xl font-bold">Total Schools</h2>
          <p className="text-3xl mt-2">120</p>
          <Button className="mt-4">View All</Button>
        </CardContent>
      </Card>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <h1 className="text-2xl font-bold">Super Admin Dashboard</h1>
    </motion.div>
    </div>
  );
};

export default SuperAdminDashboard;