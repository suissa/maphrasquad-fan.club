import Exa from "exa-js";

const exa = new Exa(process.env.EXA_API_KEY);

const run = await exa.agent.runs.create({ query: "list the most viewed in youtube talking maphra is ai", systemPrompt: "title, url, views, top comments" });

const completedRun = await exa.agent.runs.pollUntilFinished(run.id);
console.log(completedRun.output?.text);