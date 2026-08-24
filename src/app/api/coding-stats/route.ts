import { NextResponse } from 'next/server';
import { Analytics } from "@vercel/analytics/next"
export const dynamic = 'force-dynamic';

export async function GET() {
  // 1. LeetCode Stats
  let leetcode = {
    easy: 120,
    medium: 288,
    hard: 51,
    rating: 1766,
    solved: 459,
  };
  try {
    const graphqlRes = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
      body: JSON.stringify({
        query: `
          query getUserProfile($username: String!) {
            matchedUser(username: $username) {
              submitStats: submitStatsGlobal {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
            }
            userContestRanking(username: $username) {
              rating
            }
          }
        `,
        variables: { username: 'DyuNgi' },
      }),
      next: { revalidate: 3600 } // cache for 1 hour
    });

    if (graphqlRes.ok) {
      const result = await graphqlRes.json();
      const data = result.data;
      if (data && data.matchedUser && data.matchedUser.submitStats) {
        const statsList = data.matchedUser.submitStats.acSubmissionNum;
        const easyStats = statsList.find((s: any) => s.difficulty === 'Easy');
        const mediumStats = statsList.find((s: any) => s.difficulty === 'Medium');
        const hardStats = statsList.find((s: any) => s.difficulty === 'Hard');
        const allStats = statsList.find((s: any) => s.difficulty === 'All');

        leetcode.easy = easyStats ? easyStats.count : leetcode.easy;
        leetcode.medium = mediumStats ? mediumStats.count : leetcode.medium;
        leetcode.hard = hardStats ? hardStats.count : leetcode.hard;
        leetcode.solved = allStats ? allStats.count : (leetcode.easy + leetcode.medium + leetcode.hard);
      }
      if (data && data.userContestRanking) {
        leetcode.rating = Math.round(data.userContestRanking.rating);
      }
    }
  } catch (err) {
    console.error('Error fetching LeetCode stats:', err);
  }

  // 2. Codeforces Stats
  let codeforces = {
    rating: 1108,
    rank: 'Newbie',
    solved: 250,
  };
  try {
    const infoRes = await fetch('https://codeforces.com/api/user.info?handles=dyumna11', {
      next: { revalidate: 3600 }
    });
    if (infoRes.ok) {
      const infoData = await infoRes.json();
      if (infoData.status === 'OK' && infoData.result && infoData.result[0]) {
        const user = infoData.result[0];
        codeforces.rating = user.rating || 1108;
        codeforces.rank = user.rank ? user.rank.charAt(0).toUpperCase() + user.rank.slice(1) : 'Newbie';
      }
    }

    const statusRes = await fetch('https://codeforces.com/api/user.status?handle=dyumna11', {
      next: { revalidate: 3600 }
    });
    if (statusRes.ok) {
      const statusData = await statusRes.json();
      if (statusData.status === 'OK' && Array.isArray(statusData.result)) {
        const solvedProblems = new Set<string>();
        statusData.result.forEach((sub: any) => {
          if (sub.verdict === 'OK' && sub.problem) {
            const problemId = `${sub.problem.contestId}-${sub.problem.index}`;
            solvedProblems.add(problemId);
          }
        });
        if (solvedProblems.size > 0) {
          codeforces.solved = solvedProblems.size;
        }
      }
    }
  } catch (err) {
    console.error('Error fetching Codeforces stats:', err);
  }

  // 3. CodeChef Stats
  let codechef = {
    rating: 1490,
    stars: 2,
    rank: 'Top 15%',
    solved: 250,
  };
  try {
    const res = await fetch('https://www.codechef.com/users/dyumna11', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8'
      },
      next: { revalidate: 3600 }
    });
    // If CodeChef redirects to home page, the profile doesn't exist or we got blocked
    if (res.ok && !res.url.endsWith('codechef.com/')) {
      const html = await res.text();
      
      const ratingMatch = html.match(/<div class="rating-number">\s*(\d+)\s*<\/div>/);
      if (ratingMatch && ratingMatch[1]) {
        codechef.rating = parseInt(ratingMatch[1], 10);
      }

      const ratingStarMatch = html.match(/rating-star">([\s\S]*?)<\/div>/);
      if (ratingStarMatch && ratingStarMatch[1]) {
        const starsCount = (ratingStarMatch[1].match(/&#9733;/g) || []).length;
        if (starsCount > 0) {
          codechef.stars = starsCount;
        }
      }

      const solvedMatch = html.match(/Total Problems Solved:\s*(\d+)/) || html.match(/<h3>Total Problems Solved:\s*(\d+)<\/h3>/);
      if (solvedMatch && solvedMatch[1]) {
        codechef.solved = parseInt(solvedMatch[1], 10);
      }
    }
  } catch (err) {
    console.error('Error fetching CodeChef stats:', err);
  }

  // 4. GitHub Stats
  let github = {
    commits: 500,
    repos: 28,
  };
  try {
    const reposRes = await fetch('https://api.github.com/users/dyumna11', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      next: { revalidate: 3600 }
    });
    if (reposRes.ok) {
      const reposData = await reposRes.json();
      if (reposData && typeof reposData.public_repos === 'number') {
        github.repos = reposData.public_repos;
      }
    }

    const contributionsRes = await fetch('https://github.com/users/dyumna11/contributions', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      next: { revalidate: 3600 }
    });
    if (contributionsRes.ok) {
      const html = await contributionsRes.text();
      const contributionsMatch = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s*contributions/i);
      if (contributionsMatch && contributionsMatch[1]) {
        github.commits = parseInt(contributionsMatch[1].replace(/,/g, ''), 10);
      }
    }
  } catch (err) {
    console.error('Error fetching GitHub stats:', err);
  }

  return NextResponse.json({
    leetcode,
    codeforces,
    codechef,
    github,
  });
}
