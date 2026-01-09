const simpleGit = require('simple-git');

async function getGitLogs(repoPath, options = {}) {
  const git = simpleGit(repoPath);
  const logOptions = {
    '--all': null,
  };

  if (options.author) {
    logOptions['--author'] = options.author;
  }
  if (options.since) {
    logOptions['--since'] = options.since;
  }

  try {
    const logs = await git.log(logOptions);
    return logs.all.map(log => ({
      hash: log.hash,
      date: log.date,
      author: log.author_name,
      message: log.message
    }));
  } catch (error) {
    console.error(`Error reading git logs from ${repoPath}:`, error.message);
    return [];
  }
}

module.exports = { getGitLogs };
