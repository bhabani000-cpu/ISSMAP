import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useNews } from '../hooks/useNews';

// We'll define some categories for the news. Since we don't have category from the API, we can use the source or try to infer from title.
// For simplicity, we'll group by source and count articles per source.

export default function NewsDistributionChart({ articles }) {
  // If articles is not provided, we can use the hook, but the NewsSection passes articles.
  // We'll use the articles prop.

  // Group by source
  const sourceCounts = {};
  articles.forEach(article => {
    const source = article.source;
    sourceCounts[source] = (sourceCounts[source] || 0) + 1;
  });

  // Convert to array of objects for recharts
  const data = Object.keys(sourceCounts).map(source => ({
    source,
    count: sourceCounts[source]
  }));

  // Define colors for the pie chart slices
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold mb-4 text-light-text dark:text-dark-text">
        News Distribution by Source
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="count"
            nameKey="source"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={120}
            labelLine={false}
            label={({ name, percent }) => (
              <text
                x={0}
                y={0}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#ffffff"
                fontSize={12}
              >
                {`${name}: ${(percent * 100).toFixed(0)}%`}
              </text>
            )}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}