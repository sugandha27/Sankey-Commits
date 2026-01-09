const { getGitLogs } = require('./lib/git');
const { generateSankeyHTML } = require('./lib/sankey');
const fs = require('fs');
const path = require('path');

async function generateSankey(options) {
  const { paths, output, author, since } = options;
  let allCommits = [];

  for (const repoPath of paths) {
    const absolutePath = path.resolve(repoPath);
    const repoName = path.basename(absolutePath);
    const commits = await getGitLogs(absolutePath, { author, since });
    allCommits.push(...commits.map(c => ({ ...c, repo: repoName })));
  }

  const html = generateSankeyHTML(allCommits, author);
  fs.writeFileSync(output, html);
  return output;
}

module.exports = { generateSankey };
