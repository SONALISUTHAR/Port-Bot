import { useState, useEffect } from 'react';

const GITEA_URL   = 'http://147.79.66.211:3000';
const GITEA_USER  = 'Sonali';
const GITEA_TOKEN = import.meta.env.VITE_GITEA_TOKEN;

function buildCalendar(dates) {
  const countMap = {};
  dates.forEach(d => {
    const day = d.slice(0, 10);
    countMap[day] = (countMap[day] || 0) + 1;
  });

  const weeks = [];
  const today = new Date();
  const start = new Date(today);
  start.setDate(start.getDate() - 364);
  start.setDate(start.getDate() - start.getDay()); // align to Sunday

  let current = new Date(start);
  while (current <= today) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const iso = current.toISOString().slice(0, 10);
      week.push({ date: iso, contributionCount: countMap[iso] || 0 });
      current.setDate(current.getDate() + 1);
    }
    weeks.push({ contributionDays: week });
  }

  const totalContributions = Object.values(countMap).reduce((a, b) => a + b, 0);
  return { weeks, totalContributions };
}

export function useGitHubContributions() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const source                = 'Gitea';

  useEffect(() => {
    const headers = { Authorization: `token ${GITEA_TOKEN}` };

    async function fetchData() {
      try {
        // Step 1 — get all repos the user has access to
        const reposRes = await fetch(
          `${GITEA_URL}/api/v1/user/repos?limit=50&type=all`,
          { headers }
        );
        const repos = await reposRes.json();

        if (!Array.isArray(repos)) {
          throw new Error('Could not fetch repos — check VITE_GITEA_TOKEN in .env');
        }

        // Step 2 — fetch commits from every repo
        const allDates = [];
        await Promise.all(
          repos.map(async repo => {
            try {
              const res = await fetch(
                `${GITEA_URL}/api/v1/repos/${repo.full_name}/commits?limit=100&token=${GITEA_TOKEN}`,
                { headers }
              );
              const commits = await res.json();
              if (Array.isArray(commits)) {
                commits.forEach(c => {
                  const date = c.commit?.author?.date;
                  if (date) allDates.push(date);
                });
              }
            } catch (_) {}
          })
        );

        setData(buildCalendar(allDates));
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { data, loading, error, source };
}
