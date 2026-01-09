# Sankey-Commits

A Node.js package to visualize your git contributions as a beautiful Sankey Diagram.

## Features

- 📊 Visualize git contributions across multiple repositories.
- 🌳 Sankey tree representation showing the flow of commits.
- 🛠️ Customizable output formats (HTML, PNG, SVG).
- 🚀 Easy to use CLI and programmatic API.

## Installation

You can install `sankey-commits` via npm:

```bash
npm install sankey-commits
```

Or use it directly with npx:

```bash
npx sankey-commits --help
```

## Usage

### CLI

To generate a Sankey diagram for the current directory:

```bash
sankey-commits generate --output diagram.html
```

To include multiple repositories:

```bash
sankey-commits generate --path ./project1 --path ./project2 --output multi-repo.html
```

### Programmatic API

```javascript
const { generateSankey } = require('sankey-commits');

const options = {
  paths: ['./path/to/repo'],
  output: 'sankey.html',
};

generateSankey(options)
  .then(() => console.log('Successfully generated Sankey Diagram!'))
  .catch(err => console.error('Error generating diagram:', err));
```

## Configuration

You can configure the diagram options by passing a config file or using CLI flags.

| Option | Description | Default |
| --- | --- | --- |
| `--path` | Path to git repository | `.` |
| `--output` | Output filename | `sankey.html` |
| `--author` | Filter by git author name (from git config) | All commits |
| `--since` | Date range start | 1 year ago |

## Finding Your Git Author Name

The `--author` flag filters commits by your **git author name**, not your GitHub username. They are different:

- **Git author name**: The name in your local git config (e.g., "Sugandha Bhandari")
- **GitHub username**: Your GitHub account handle (e.g., "sugandha27")

**Find your git author name:**
```bash
git config user.name
```

**Examples:**
```bash
# Generate tree for a specific author
node bin/cli.js generate --author "Sugandha Bhandari" --output my-tree.html

# Generate tree for all authors in the repository
node bin/cli.js generate --output all-contributions.html
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
