import assert from "node:assert/strict";
import { test } from "node:test";
import { classifyPageReferrer } from "@/lib/websiteAnalytics/attribution";
import { type AnalyticsSource, type ReferrerSite } from "@/lib/websiteAnalytics/contract";

const HOSTS: Readonly<Record<ReferrerSite, readonly [string, AnalyticsSource]>> = {
  baidu: ["www.baidu.com", "search"],
  bing: ["www.bing.com", "search"],
  brave: ["search.brave.com", "search"],
  chatgpt: ["chatgpt.com", "ai_assistant"],
  claude: ["claude.ai", "ai_assistant"],
  duckduckgo: ["duckduckgo.com", "search"],
  facebook: ["l.facebook.com", "social"],
  gemini: ["gemini.google.com", "ai_assistant"],
  github: ["github.com", "referral"],
  google: ["www.google.co.uk", "search"],
  instagram: ["www.instagram.com", "social"],
  linkedin: ["www.linkedin.com", "social"],
  perplexity: ["www.perplexity.ai", "ai_assistant"],
  reddit: ["old.reddit.com", "social"],
  x: ["t.co", "social"],
  yahoo: ["search.yahoo.com", "search"],
  yandex: ["yandex.ru", "search"],
  youtube: ["youtu.be", "social"],
};

test("website attribution reports only the approved referrer-site label for known hosts", () => {
  for (const [referrerSite, [host, source]] of Object.entries(HOSTS)) {
    assert.deepEqual(
      classifyPageReferrer(`https://${host}/private-path?campaign=private#fragment`, "https://nentaf.com"),
      { source, referrerSite },
    );
  }
});

test("website attribution omits referrerSite for unlisted hosts and internal visits", () => {
  const origin = "https://nentaf.com";
  assert.deepEqual(classifyPageReferrer("https://google.com.example.test/search", origin), { source: "referral" });
  assert.deepEqual(classifyPageReferrer("https://google.com@example.test/search", origin), { source: "referral" });
  assert.deepEqual(classifyPageReferrer("https://www.tiktok.com/profile", origin), { source: "social" });
  assert.deepEqual(classifyPageReferrer("https://nentaf.com/privacy/?secret=1", origin), { source: "internal" });
  assert.deepEqual(classifyPageReferrer("", origin), { source: "direct" });
});
