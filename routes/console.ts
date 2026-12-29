// cron every minute
Deno.cron("iam-throy-keep-alive", "*/1 * * * *", async () => {
    const fetched = await fetch(env("APP_URL") + "/api/keep-alive");
    const res = await fetched.json();
    console.log("Keep alive response:", res);
});