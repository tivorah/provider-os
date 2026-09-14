import type { FastifyPluginAsync } from "fastify";
export const dashboardRoutes: FastifyPluginAsync = async (app) => {
  app.addHook("preHandler", app.requireAuth);
  app.get("/dashboard", async (request) => ({
    data: {
      greeting: `Good morning, ${request.principal!.firstName}`,
      summary: "Your services are running smoothly. Two items need your attention.",
      widgets: [
        { id: "today-shifts", title: "Today's shifts", value: "24", detail: "22 confirmed · 2 open", trend: "+8%", tone: "indigo" },
        { id: "team-ready", title: "Team ready", value: "96%", detail: "3 credentials need attention", trend: "+2.4%", tone: "mint" },
        { id: "claims", title: "Claims awaiting", value: "$18,420", detail: "12 ready to submit", tone: "amber" },
        { id: "incidents", title: "Open incidents", value: "2", detail: "No reporting deadlines at risk", tone: "rose" }
      ],
      roster: [
        { id: "shift-1", time: "8:00 am", participant: "Ethan Carter", worker: "Ava Williams", status: "In progress", colour: "#635bff" },
        { id: "shift-2", time: "10:30 am", participant: "Grace Martin", worker: "Jack Harris", status: "Confirmed", colour: "#18a978" },
        { id: "shift-3", time: "1:00 pm", participant: "Lucas Brown", worker: "Open shift", status: "Needs worker", colour: "#ee964b" },
        { id: "shift-4", time: "3:30 pm", participant: "Isla Wilson", worker: "Amelia Taylor", status: "Confirmed", colour: "#18a978" }
      ],
      attention: [
        { id: "attn-1", title: "Credential expires in 7 days", detail: "Working With Children Check · Liam Smith", kind: "credential" },
        { id: "attn-2", title: "Two open shifts tomorrow", detail: "Community participation · Western Sydney", kind: "roster" }
      ]
    }
  }));
};
