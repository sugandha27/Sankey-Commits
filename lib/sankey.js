const fs = require('fs');
const path = require('path');

function generateSankeyHTML(commits, authorName) {
  const treeData = processCommitsForTree(commits, authorName);
  const displayName = authorName || "Total Contributions";
  
  // Read the HTML template
  const templatePath = require('path').join(__dirname, 'template.html');
  let html = require('fs').readFileSync(templatePath, 'utf8');
  
  // Replace template variables
  html = html.replace('{{DISPLAY_NAME}}', displayName);
  html = html.replace('{{AVATAR}}', displayName.charAt(0).toUpperCase());
  html = html.replace('{{TOTAL_COMMITS}}', commits.length);
  
  // Inject data as JSON into a script tag before closing body
  const dataScript = `<script>
    window.treeData = ${JSON.stringify(treeData)};
    window.commitCount = ${commits.length};
  </script>`;
  
  html = html.replace('</body>', dataScript + '</body>');
  
  return html;
}

function processCommitsForTree(commits, authorName) {
  const repoMap = new Map();

  // Filter if authorName is provided, otherwise process all but focus on repositories
  const sourceCommits = authorName 
    ? commits.filter(c => c.author.toLowerCase() === authorName.toLowerCase())
    : commits;

  sourceCommits.forEach(commit => {
    if (!repoMap.has(commit.repo)) {
      repoMap.set(commit.repo, { name: commit.repo, commits: [], commitCount: 0 });
    }
    const repo = repoMap.get(commit.repo);
    repo.commits.push(commit);
    repo.commitCount++;
  });

  return {
    repos: Array.from(repoMap.values()).sort((a, b) => b.commitCount - a.commitCount)
  };
}

module.exports = { generateSankeyHTML };
