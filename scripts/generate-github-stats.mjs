import fs from "node:fs";
import path from "node:path";

const GRAPHQL_QUERY = `
query($login: String!) {
  user(login: $login) {
    name
    login
    contributionsCollection {
      totalCommitContributions
      restrictedContributionsCount
      totalPullRequestContributions
      totalIssueContributions
      totalPullRequestReviewContributions
      contributionCalendar {
        totalContributions
      }
    }
    pullRequests(first: 1) {
      totalCount
    }
    issues(first: 1) {
      totalCount
    }
    repositories(
      first: 100
      ownerAffiliations: OWNER
      isFork: false
      orderBy: { field: UPDATED_AT, direction: DESC }
    ) {
      totalCount
      nodes {
        name
        stargazerCount
        languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
          edges {
            size
            node {
              name
              color
            }
          }
        }
      }
    }
  }
}
`;

function parseArgs(argv) {
  let outDir = "dist";
  let inputJson = null;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--out-dir" && argv[i + 1]) {
      outDir = argv[i + 1];
      i += 1;
    } else if (arg === "--input-json" && argv[i + 1]) {
      inputJson = argv[i + 1];
      i += 1;
    }
  }

  return { outDir, inputJson };
}

function escapeXml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function formatNumber(num) {
  return Number(num || 0).toLocaleString("en-US");
}

function computeRank({ commits1Y, totalPRs, contributions1Y, totalStars, publicRepos }) {
  const rawScore =
    Math.min(commits1Y / 1000, 1.5) * 30 +
    Math.min(totalPRs / 200, 1.5) * 28 +
    Math.min(contributions1Y / 1500, 1.5) * 24 +
    Math.min(totalStars / 25, 1.5) * 10 +
    Math.min(publicRepos / 30, 1.5) * 8;

  let grade = "B";
  if (rawScore >= 132) grade = "S";
  else if (rawScore >= 115) grade = "A++";
  else if (rawScore >= 95) grade = "A+";
  else if (rawScore >= 75) grade = "A";
  else if (rawScore >= 50) grade = "B+";

  const progress = Math.max(0.25, Math.min(0.96, rawScore / 150));
  return { grade, progress };
}

function computeTopLanguages(repoNodes, { limit = 8, sizeWeight = 0.5, countWeight = 0.5 } = {}) {
  const langMap = new Map();

  for (const repo of repoNodes || []) {
    const edges = repo?.languages?.edges || [];
    for (const edge of edges) {
      const name = edge?.node?.name;
      const size = Number(edge?.size || 0);
      if (!name || size <= 0) continue;
      if (name.toLowerCase() === "html") continue;

      const color = edge?.node?.color || "#FEAD1E";
      const prev = langMap.get(name) || { name, color, size: 0, count: 0 };
      prev.size += size;
      prev.count += 1;
      langMap.set(name, prev);
    }
  }

  const ranked = [...langMap.values()]
    .map((item) => ({
      ...item,
      score: Math.pow(item.size, sizeWeight) * Math.pow(item.count, countWeight),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  const totalScore = ranked.reduce((sum, item) => sum + item.score, 0) || 1;
  return ranked.map((item) => ({
    name: item.name,
    color: item.color,
    ratio: item.score / totalScore,
    percent: ((item.score / totalScore) * 100).toFixed(1),
  }));
}

function statIcon(kind) {
  switch (kind) {
    case "star":
      // 5-pointed star (no 4-pointed sparkle icon)
      return '<polygon points="8,1.6 9.95,5.55 14.3,6.18 11.15,9.25 11.9,13.6 8,11.55 4.1,13.6 4.85,9.25 1.7,6.18 6.05,5.55" fill="#FEAD1E"/>';
    case "commit":
      return '<line x1="1.5" y1="8" x2="14.5" y2="8" stroke="#FEAD1E" stroke-width="1.6" stroke-linecap="round"/><circle cx="8" cy="8" r="3" fill="#0B0B0C" stroke="#FEAD1E" stroke-width="1.8"/>';
    case "pr":
      return '<line x1="4.5" y1="5" x2="4.5" y2="11" stroke="#FEAD1E" stroke-width="1.6" stroke-linecap="round"/><path d="M11.5 11V6.8a2.3 2.3 0 0 0-2.3-2.3H7.4" fill="none" stroke="#FEAD1E" stroke-width="1.6" stroke-linecap="round"/><circle cx="4.5" cy="3.5" r="1.8" fill="#0B0B0C" stroke="#FEAD1E" stroke-width="1.5"/><circle cx="4.5" cy="12.5" r="1.8" fill="#0B0B0C" stroke="#FEAD1E" stroke-width="1.5"/><circle cx="11.5" cy="12.5" r="1.8" fill="#0B0B0C" stroke="#FEAD1E" stroke-width="1.5"/>';
    case "activity":
      return '<polyline points="1.5,8.5 4.5,8.5 6.4,3.2 9.5,12.8 11.5,8.5 14.5,8.5" fill="none" stroke="#FEAD1E" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>';
    case "repo":
    default:
      return '<rect x="2.8" y="2" width="10.4" height="12" rx="1.8" fill="none" stroke="#FEAD1E" stroke-width="1.6"/><line x1="2.8" y1="10.6" x2="13.2" y2="10.6" stroke="#FEAD1E" stroke-width="1.4"/><line x1="5.6" y1="5.4" x2="10.4" y2="5.4" stroke="#FEAD1E" stroke-width="1.4" stroke-linecap="round"/>';
  }
}

function renderStatsSvg({ displayName, stats, rank }) {
  const rows = [
    { icon: "star", label: "Total Stars Earned", value: formatNumber(stats.totalStars) },
    { icon: "commit", label: "Total Commits (1Y)", value: formatNumber(stats.commits1Y) },
    { icon: "pr", label: "Total Pull Requests", value: formatNumber(stats.totalPRs) },
    { icon: "activity", label: "Total Contributions", value: formatNumber(stats.contributions1Y) },
    { icon: "repo", label: "Public Repositories", value: formatNumber(stats.publicRepos) },
  ];

  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = (circumference * (1 - rank.progress)).toFixed(2);
  const titleText = escapeXml(`${displayName}'s GitHub Stats`);

  const rowsMarkup = rows
    .map((row, idx) => {
      const y = 66 + idx * 25;
      return `
  <g transform="translate(25, ${y - 11})">
    <svg width="15" height="15" viewBox="0 0 16 16">${statIcon(row.icon)}</svg>
    <text x="24" y="12" fill="#E4E4E7" font-size="13" font-weight="500" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">${escapeXml(row.label)}</text>
    <text x="271" y="12" fill="#FFFFFF" font-size="13.5" font-weight="700" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">${escapeXml(row.value)}</text>
  </g>`;
    })
    .join("");

  return `<svg width="495" height="195" viewBox="0 0 495 195" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${titleText}">
  <title>${titleText}</title>
  <rect x="0.75" y="0.75" width="493.5" height="193.5" rx="9.5" fill="#0B0B0C" stroke="#1F1F24" stroke-width="1.5"/>

  <text x="25" y="36" fill="#FEAD1E" font-size="17.5" font-weight="700" letter-spacing="-0.2" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">${titleText}</text>

  ${rowsMarkup}

  <line x1="322" y1="54" x2="322" y2="168" stroke="#1F1F24" stroke-width="1.2"/>

  <g transform="translate(408, 108)">
    <circle cx="0" cy="0" r="${radius}" fill="none" stroke="#27272A" stroke-width="6.5"/>
    <circle cx="0" cy="0" r="${radius}" fill="none" stroke="#FEAD1E" stroke-width="6.5" stroke-linecap="round"
      stroke-dasharray="${circumference.toFixed(2)}" stroke-dashoffset="${dashOffset}"
      transform="rotate(-90)"/>
    <text x="0" y="3" fill="#FFFFFF" font-size="25" font-weight="800" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">${escapeXml(rank.grade)}</text>
    <text x="0" y="21" fill="#FEAD1E" font-size="9.5" font-weight="700" letter-spacing="1.4" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">RANK</text>
  </g>
</svg>
`;
}

function renderTopLangsSvg(languages) {
  const barX = 25;
  const barY = 49;
  const barW = 445;
  const barH = 9;

  let cursorX = barX;
  const segments = languages
    .map((lang, idx) => {
      const segW =
        idx === languages.length - 1
          ? barX + barW - cursorX
          : Math.max(4, Math.round(lang.ratio * barW));
      const rect = `<rect x="${cursorX}" y="${barY}" width="${Math.max(0, segW)}" height="${barH}" fill="${escapeXml(lang.color)}"/>`;
      cursorX += segW;
      return rect;
    })
    .join("");

  const legend = languages
    .map((lang, idx) => {
      const col = idx < 4 ? 0 : 1;
      const row = idx % 4;
      const x = col === 0 ? 25 : 262;
      const y = 82 + row * 22;
      const valueX = col === 0 ? 228 : 470;
      return `
  <g>
    <circle cx="${x + 4.5}" cy="${y - 4}" r="4.5" fill="${escapeXml(lang.color)}"/>
    <text x="${x + 15}" y="${y}" fill="#E4E4E7" font-size="12.5" font-weight="500" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">${escapeXml(lang.name)}</text>
    <text x="${valueX}" y="${y}" fill="#A1A1AA" font-size="11.5" font-weight="600" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">${escapeXml(lang.percent)}%</text>
  </g>`;
    })
    .join("");

  return `<svg width="495" height="168" viewBox="0 0 495 168" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Most Used Languages">
  <title>Most Used Languages</title>
  <defs>
    <clipPath id="lang-bar-clip">
      <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="4.5"/>
    </clipPath>
  </defs>
  <rect x="0.75" y="0.75" width="493.5" height="166.5" rx="9.5" fill="#0B0B0C" stroke="#1F1F24" stroke-width="1.5"/>

  <text x="25" y="34" fill="#FEAD1E" font-size="17" font-weight="700" letter-spacing="-0.2" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">Most Used Languages</text>
  <text x="470" y="34" fill="#71717A" font-size="10.5" font-weight="600" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">Top 8 · Weighted</text>

  <rect x="${barX}" y="${barY}" width="${barW}" height="${barH}" rx="4.5" fill="#1F1F24"/>
  <g clip-path="url(#lang-bar-clip)">
    ${segments}
  </g>

  ${legend}
</svg>
`;
}

async function fetchUserData(username) {
  const token = process.env.STATS_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("Missing GITHUB_TOKEN or STATS_TOKEN environment variable.");
  }

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": `${username}-profile-stats`,
    },
    body: JSON.stringify({
      query: GRAPHQL_QUERY,
      variables: { login: username },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub GraphQL error ${res.status}: ${body.slice(0, 400)}`);
  }

  const payload = await res.json();
  if (payload.errors?.length) {
    throw new Error(`GitHub GraphQL errors: ${JSON.stringify(payload.errors)}`);
  }
  return payload;
}

async function main() {
  const { outDir, inputJson } = parseArgs(process.argv.slice(2));
  const username = process.env.GITHUB_USERNAME || "akbarekaputra01";

  const payload = inputJson
    ? JSON.parse(fs.readFileSync(path.resolve(inputJson), "utf8"))
    : await fetchUserData(username);

  const user = payload?.data?.user;
  if (!user) {
    throw new Error("GraphQL response missing data.user");
  }

  const cc = user.contributionsCollection || {};
  const repoNodes = user.repositories?.nodes || [];
  const stats = {
    totalStars: repoNodes.reduce((sum, r) => sum + Number(r?.stargazerCount || 0), 0),
    commits1Y:
      Number(cc.totalCommitContributions || 0) +
      Number(cc.restrictedContributionsCount || 0),
    totalPRs: Number(user.pullRequests?.totalCount || 0),
    contributions1Y: Number(cc.contributionCalendar?.totalContributions || 0),
    publicRepos: Number(user.repositories?.totalCount || repoNodes.length),
  };

  const rank = computeRank(stats);
  const languages = computeTopLanguages(repoNodes, {
    limit: 8,
    sizeWeight: 0.5,
    countWeight: 0.5,
  });

  const resolvedOut = path.resolve(outDir);
  fs.mkdirSync(resolvedOut, { recursive: true });

  const displayName = user.name || user.login || username;
  fs.writeFileSync(
    path.join(resolvedOut, "github-stats.svg"),
    renderStatsSvg({ displayName, stats, rank }),
    "utf8"
  );
  fs.writeFileSync(
    path.join(resolvedOut, "top-langs.svg"),
    renderTopLangsSvg(languages),
    "utf8"
  );

  console.log("Generated github-stats.svg & top-langs.svg:", {
    outDir: resolvedOut,
    stats,
    rank: { grade: rank.grade, progress: Number(rank.progress.toFixed(3)) },
    languages: languages.map((l) => `${l.name}:${l.percent}%`),
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
