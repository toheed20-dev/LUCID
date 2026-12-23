
export async function canCrawl(
  pageUrl: string
): Promise<boolean> {
  try {
    const url = new URL(pageUrl);

    const robotsUrl = `${url.origin}/robots.txt`;

    const response = await fetch(robotsUrl, {
      headers: {
        "User-Agent": "LUCIDBot/1.0",
      },
      signal: AbortSignal.timeout(5000),
    });

    // If robots.txt is unavailable, don't crawl yet.
    if (!response.ok) {
      return false;
    }

    const robotsText = await response.text();

    const lines = robotsText.split("\n");

    let appliesToLUCID = false;
    let appliesToAll = false;

    for (const line of lines) {
      const cleanLine = line
        .split("#")[0]
        .trim();

      const [key, ...valueParts] = cleanLine.split(":");

      if (!key || !valueParts.length) continue;

      const value = valueParts.join(":").trim();

      if (key.toLowerCase() === "user-agent") {
        appliesToLUCID =
          value.toLowerCase() === "lucidbot";

        appliesToAll = value === "*";
      }

      if (
        (appliesToLUCID || appliesToAll) &&
        key.toLowerCase() === "disallow" &&
        value !== ""
      ) {
        if (url.pathname.startsWith(value)) {
          return false;
        }
      }
    }

    return true;
  } catch {
    return false;
  }
}
