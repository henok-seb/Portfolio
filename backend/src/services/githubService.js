const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
let cachedEntry = null;

const GITHUB_GRAPHQL_QUERY = `
  query ($username: String!) {
    user(login: $username) {
      login
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              color
            }
          }
        }
      }
      repositories(
        first: 50
        ownerAffiliations: OWNER
        isFork: false
        orderBy: { field: UPDATED_AT, direction: DESC }
      ) {
        totalCount
        nodes {
          languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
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

function computeTopLanguages(repoNodes = []) {
  const totals = new Map();
  let grandTotal = 0;

  for (const repo of repoNodes) {
    const edges = repo?.languages?.edges || [];
    for (const edge of edges) {
      const name = edge?.node?.name;
      const color = edge?.node?.color || '#10B981';
      const size = edge?.size || 0;
      if (!name || size <= 0) continue;

      grandTotal += size;
      const existing = totals.get(name) || { name, color, size: 0 };
      existing.size += size;
      totals.set(name, existing);
    }
  }

  if (grandTotal === 0) return [];

  return Array.from(totals.values())
    .sort((a, b) => b.size - a.size)
    .slice(0, 5)
    .map((lang) => ({
      name: lang.name,
      color: lang.color,
      percentage: Math.max(1, Math.round((lang.size / grandTotal) * 100)),
    }));
}

export async function getGitHubActivity() {
  const now = Date.now();
  if (cachedEntry && now - cachedEntry.timestamp < CACHE_TTL_MS) {
    return { ...cachedEntry.data, cached: true };
  }

  const token = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME || 'henok-seb';

  if (!token || token === 'ghp_replace_with_your_token') {
    const err = new Error('GITHUB_TOKEN is not configured on the server.');
    err.statusCode = 503;
    throw err;
  }

  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'henok-sebratu-portfolio',
    },
    body: JSON.stringify({
      query: GITHUB_GRAPHQL_QUERY,
      variables: { username },
    }),
  });

  if (!response.ok) {
    if (cachedEntry) {
      return { ...cachedEntry.data, cached: true, stale: true };
    }
    const err = new Error(`GitHub GraphQL returned HTTP ${response.status}`);
    err.statusCode = 502;
    throw err;
  }

  const json = await response.json();
  if (json.errors || !json.data?.user) {
    if (cachedEntry) {
      return { ...cachedEntry.data, cached: true, stale: true };
    }
    const msg = json.errors?.[0]?.message || `GitHub user "${username}" not found`;
    const err = new Error(msg);
    err.statusCode = 502;
    throw err;
  }

  const user = json.data.user;
  const calendar = user.contributionsCollection.contributionCalendar;
  const payload = {
    username: user.login,
    totalContributions: calendar.totalContributions,
    weeks: calendar.weeks,
    publicRepos: user.repositories.totalCount,
    topLanguages: computeTopLanguages(user.repositories.nodes),
    fetchedAt: new Date().toISOString(),
  };

  cachedEntry = {
    data: payload,
    timestamp: now,
  };

  return { ...payload, cached: false };
}
